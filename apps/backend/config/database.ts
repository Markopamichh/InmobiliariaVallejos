import { parse } from 'pg-connection-string';

export default ({ env }) => {
  const databaseUrl = env('DATABASE_URL');

  if (databaseUrl) {
    // Usar Supabase PostgreSQL
    const config = parse(databaseUrl);

    return {
      connection: {
        client: 'postgres',
        connection: {
          host: config.host,
          port: Number(config.port),
          database: config.database,
          user: config.user,
          password: config.password,
          ssl: {
            rejectUnauthorized: env.bool('DATABASE_SSL_SELF', false),
          },
        },
        pool: {
          min: 2,
          max: 10,
        },
        debug: false,
      },
    };
  }

  // Fallback a SQLite para desarrollo local (si no hay DATABASE_URL)
  return {
    connection: {
      client: 'sqlite',
      connection: {
        filename: env('DATABASE_FILENAME', '.tmp/data.db'),
      },
      useNullAsDefault: true,
    },
  };
};
