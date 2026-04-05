-- Run this in your MySQL database to ensure the newly connected APIs work!

CREATE TABLE IF NOT EXISTS Blood_Request (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    hospital_id VARCHAR(255) NOT NULL,
    bank_id VARCHAR(255) NOT NULL,
    blood_grp VARCHAR(10) NOT NULL,
    units_needed INT NOT NULL,
    urgency_level VARCHAR(50) DEFAULT 'NORMAL',
    status VARCHAR(50) DEFAULT 'PENDING',
    request_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (hospital_id) REFERENCES \`User\`(user_id),
    FOREIGN KEY (bank_id) REFERENCES \`User\`(user_id)
);

CREATE TABLE IF NOT EXISTS Blood_Stock (
    stock_id INT PRIMARY KEY,
    bank_id VARCHAR(255) NOT NULL,
    blood_grp VARCHAR(10) NOT NULL,
    units INT NOT NULL,
    collection_dt DATETIME DEFAULT CURRENT_TIMESTAMP,
    donation_id INT,
    FOREIGN KEY (bank_id) REFERENCES \`User\`(user_id)
);

-- Donor scheduling: book a slot at a blood bank (run after User / Blood_Bank exist)
CREATE TABLE IF NOT EXISTS Donation_Appointment (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    donor_id VARCHAR(10) NOT NULL,
    bank_id VARCHAR(10) NOT NULL,
    appointment_date DATE NOT NULL,
    time_slot VARCHAR(32) NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
    notes VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (donor_id) REFERENCES \`User\`(user_id) ON DELETE CASCADE,
    FOREIGN KEY (bank_id) REFERENCES \`User\`(user_id) ON DELETE CASCADE,
    UNIQUE KEY uniq_donor_bank_date_slot (donor_id, bank_id, appointment_date, time_slot)
);
