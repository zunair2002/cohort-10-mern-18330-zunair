const app = require('./app');
const logger = require('./config/logger');
const pool = require('./config/db');
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await pool.query('SELECT 1');
        logger.info('Database connection established successfully.');

        const server = app.listen(PORT, () => {
          logger.info(`backend server started on ${PORT}`);
        });

        server.on('error', (error) => {
          logger.error(
            { errorType: error.name, code: error.code },
            'Unable to start backend server'
          );
          process.exitCode = 1;
        });
    }
    catch (error) {
        logger.error(
            { errorType: error.name, code: error.code },
            'Error connecting to database'
        );
        process.exit(1);
    }
    

}
startServer();
