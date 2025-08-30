import { InjectModel } from '@nestjs/sequelize';
import {
  Sequelize,
  Transaction,
  Model,
  ModelStatic,
  FindOptions,
  CreateOptions,
  UpdateOptions,
  DestroyOptions,
} from 'sequelize';

export abstract class BaseRepository<T extends Model> {
  constructor(
    private readonly sequelize: Sequelize,
    @InjectModel(Model) private readonly model: ModelStatic<T>,
  ) {}

  /**
   * Get a new transaction or use an existing one.
   */
  protected async getTransaction(
    transaction?: Transaction,
  ): Promise<Transaction> {
    return transaction ?? (await this.sequelize.transaction());
  }

  /**
   * Find all records with optional conditions.
   */
  async findAll(options?: FindOptions<T>): Promise<T[]> {
    return this.model.findAll(options);
  }

  /**
   * Find one record by ID with optional conditions.
   */
  async findById(
    id: number,
    options?: Omit<FindOptions<T>, 'where'>,
  ): Promise<T | null> {
    return this.model.findByPk(id, options);
  }

  /**
   * Create a new record.
   */
  async create(data: Partial<T>, options?: CreateOptions<T>): Promise<T> {
    return this.model.create(data as any, options);
  }

  /**
   * Update a record by ID.
   */
  async update(
    id: number,
    data: Partial<T>,
    options?: Omit<UpdateOptions<T>, 'where'>,
  ): Promise<[affectedCount: number]> {
    return this.model.update(data as any, {
      where: { id } as any,
      ...options,
    });
  }

  /**
   * Delete a record by ID.
   */
  async delete(
    id: number,
    options?: Omit<DestroyOptions<T>, 'where'>,
  ): Promise<number> {
    return this.model.destroy({
      where: { id } as any,
      ...options,
    });
  }

  /**
   * Run queries inside a transaction.
   */
  async runTransaction<T>(
    operation: (transaction: Transaction) => Promise<T>,
  ): Promise<T> {
    const transaction = await this.sequelize.transaction();
    try {
      const result = await operation(transaction);
      await transaction.commit();
      return result;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}
