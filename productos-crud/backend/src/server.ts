import { app } from './app.js';
import { env } from './config/env.js';
import { sequelize } from './config/database.js';
import './models/producto.model.js';

async function main() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a la base de datos');

    // El ORM crea la tabla "productos" si no existe (y ajusta columnas nuevas)
    await sequelize.sync({ alter: true });
    console.log('✅ Modelos sincronizados');

    app.listen(env.port, () => {
      console.log(`🚀 API en http://localhost:${env.port}/api/productos`);
      console.log(`📄 Swagger en http://localhost:${env.port}/api/docs`);
    });
  } catch (error) {
    console.error('❌ No se pudo iniciar el servidor:', error);
    process.exit(1);
  }
}

main();
