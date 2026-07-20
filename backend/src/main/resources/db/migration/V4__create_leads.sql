CREATE TABLE leads (

                       id BIGSERIAL PRIMARY KEY,

                       company_name VARCHAR(255) NOT NULL,

                       contact_name VARCHAR(255) NOT NULL,

                       email VARCHAR(255) UNIQUE NOT NULL,

                       phone VARCHAR(20),

                       industry VARCHAR(100),

                       lead_source VARCHAR(50),

                       priority VARCHAR(50),

                       stage VARCHAR(50),

                       estimated_value DECIMAL(15,2),

                       assigned_to BIGINT,

                       customer_id BIGINT,

                       notes TEXT,

                       created_by VARCHAR(255),

                       updated_by VARCHAR(255),

                       created_at TIMESTAMP,

                       updated_at TIMESTAMP,

                       version BIGINT,

                       CONSTRAINT fk_lead_user
                           FOREIGN KEY (assigned_to)
                               REFERENCES users(id)
);