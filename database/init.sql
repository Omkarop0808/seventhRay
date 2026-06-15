CREATE TABLE IF NOT EXISTS contracts (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow_history (
    id UUID PRIMARY KEY,
    contract_id UUID NOT NULL,
    previous_status VARCHAR(50),
    new_status VARCHAR(50) NOT NULL,
    changed_by VARCHAR(255) NOT NULL,
    changed_at TIMESTAMP NOT NULL,
    CONSTRAINT fk_contract FOREIGN KEY (contract_id) REFERENCES contracts(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX idx_contracts_title ON contracts(title);
CREATE INDEX idx_contracts_owner ON contracts(owner_name);
CREATE INDEX idx_contracts_status ON contracts(status);
CREATE INDEX idx_workflow_history_contract_id ON workflow_history(contract_id);

-- Sample Data (using specific UUIDs for testing)
INSERT INTO contracts (id, title, description, status, owner_name, created_at, updated_at) VALUES 
('a1b2c3d4-e5f6-7890-1234-56789abcdef0', 'Vendor Agreement - TechCorp', 'Annual vendor agreement for software licenses.', 'DRAFT', 'Alice Smith', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('b2c3d4e5-f6a7-8901-2345-6789abcdef01', 'Employment Contract - John Doe', 'Standard employment contract for new hire.', 'REVIEW', 'Bob Jones', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('c3d4e5f6-a7b8-9012-3456-789abcdef012', 'NDA - StartupInc', 'Non-disclosure agreement for upcoming project.', 'APPROVED', 'Charlie Brown', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('d4e5f6a7-b8c9-0123-4567-89abcdef0123', 'Office Lease - NY Branch', 'Lease agreement for the new New York office.', 'REJECTED', 'Diana Prince', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('e5f6a7b8-c9d0-1234-5678-9abcdef01234', 'Service Level Agreement - CloudHost', 'SLA for cloud hosting services.', 'ACTIVE', 'Eve Adams', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO workflow_history (id, contract_id, previous_status, new_status, changed_by, changed_at) VALUES 
(gen_random_uuid(), 'a1b2c3d4-e5f6-7890-1234-56789abcdef0', NULL, 'DRAFT', 'System', CURRENT_TIMESTAMP),
(gen_random_uuid(), 'b2c3d4e5-f6a7-8901-2345-6789abcdef01', NULL, 'DRAFT', 'System', CURRENT_TIMESTAMP - INTERVAL '1 day'),
(gen_random_uuid(), 'b2c3d4e5-f6a7-8901-2345-6789abcdef01', 'DRAFT', 'REVIEW', 'Bob Jones', CURRENT_TIMESTAMP),
(gen_random_uuid(), 'c3d4e5f6-a7b8-9012-3456-789abcdef012', NULL, 'DRAFT', 'System', CURRENT_TIMESTAMP - INTERVAL '2 days'),
(gen_random_uuid(), 'c3d4e5f6-a7b8-9012-3456-789abcdef012', 'DRAFT', 'REVIEW', 'Charlie Brown', CURRENT_TIMESTAMP - INTERVAL '1 day'),
(gen_random_uuid(), 'c3d4e5f6-a7b8-9012-3456-789abcdef012', 'REVIEW', 'APPROVED', 'Manager', CURRENT_TIMESTAMP);
