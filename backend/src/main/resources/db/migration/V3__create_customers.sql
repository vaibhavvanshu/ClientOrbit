CREATE TABLE customers (

                           id BIGSERIAL PRIMARY KEY,

                           company_name VARCHAR(255) NOT NULL,

                           industry VARCHAR(100),

                           website VARCHAR(255),

                           email VARCHAR(255) UNIQUE NOT NULL,

                           phone VARCHAR(20),

                           address TEXT,

                           city VARCHAR(100),

                           state VARCHAR(100),

                           country VARCHAR(100),

                           status VARCHAR(20) NOT NULL DEFAULT 'PROSPECT',

                           created_by VARCHAR(255) NOT NULL,

                           updated_by VARCHAR(255),

                           created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

                           updated_at TIMESTAMP,

                           version BIGINT DEFAULT 0

);