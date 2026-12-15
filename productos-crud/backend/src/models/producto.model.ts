import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from 'sequelize';
import { sequelize } from '../config/database.js';

/**
 * Entidad Producto. Sequelize crea y gestiona la tabla "productos"
 * sin escribir SQL manual.
 */
export class Producto extends Model<
  InferAttributes<Producto>,
  InferCreationAttributes<Producto>
> {
  declare id: CreationOptional<number>;
  declare nombre: string;
  declare descripcion: string;
  declare precio: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Producto.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.STRING(500),
      allowNull: false,
      defaultValue: '',
    },
    precio: {
      // DECIMAL evita errores de redondeo; el getter lo devuelve como número
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      get() {
        const raw = this.getDataValue('precio');
        return raw === null || raw === undefined ? raw : Number(raw);
      },
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'productos',
    modelName: 'Producto',
  },
);
