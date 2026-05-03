-- ============================================
-- WONDERLA PARK MANAGEMENT SYSTEM - DATABASE
-- ============================================

CREATE DATABASE IF NOT EXISTS wonderla_db;
USE wonderla_db;

-- VISITOR TABLE
CREATE TABLE IF NOT EXISTS Visitor (
    VisitorID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Age INT NOT NULL,
    Phone VARCHAR(15) UNIQUE NOT NULL
);

-- STAFF TABLE
CREATE TABLE IF NOT EXISTS Staff (
    StaffID VARCHAR(20) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Role ENUM('Operator', 'Manager', 'Technician', 'Security') NOT NULL,
    Salary DECIMAL(10,2) NOT NULL
);

-- RIDE TABLE
CREATE TABLE IF NOT EXISTS Ride (
    RideID INT AUTO_INCREMENT PRIMARY KEY,
    RideName VARCHAR(100) NOT NULL,
    RideType ENUM('Thrill', 'Water', 'Kids', 'Family') NOT NULL,
    Duration INT NOT NULL COMMENT 'Duration in minutes',
    IsActive BOOLEAN DEFAULT TRUE
);

-- TICKET TABLE
CREATE TABLE IF NOT EXISTS Ticket (
    TicketID INT AUTO_INCREMENT PRIMARY KEY,
    TicketType ENUM('Standard', 'Premium', 'VIP') NOT NULL,
    Price DECIMAL(10,2) NOT NULL,
    Date DATE NOT NULL
);

-- BOOKING TABLE
CREATE TABLE IF NOT EXISTS Booking (
    BookingID INT AUTO_INCREMENT PRIMARY KEY,
    VisitorID INT NOT NULL,
    TicketID INT,
    BookingDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (VisitorID) REFERENCES Visitor(VisitorID),
    FOREIGN KEY (TicketID) REFERENCES Ticket(TicketID)
);

-- PAYMENT TABLE
CREATE TABLE IF NOT EXISTS Payment (
    PaymentID INT AUTO_INCREMENT PRIMARY KEY,
    BookingID INT NOT NULL,
    VisitorID INT NOT NULL,
    Amount DECIMAL(10,2) NOT NULL,
    PaymentMode ENUM('Cash', 'Card', 'UPI', 'NetBanking') NOT NULL,
    PaymentDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (BookingID) REFERENCES Booking(BookingID),
    FOREIGN KEY (VisitorID) REFERENCES Visitor(VisitorID)
);

-- TICKET_RIDE (Junction Table - M:N between Ticket and Ride)
CREATE TABLE IF NOT EXISTS Ticket_Ride (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    TicketID INT NOT NULL,
    RideID INT NOT NULL,
    FOREIGN KEY (TicketID) REFERENCES Ticket(TicketID),
    FOREIGN KEY (RideID) REFERENCES Ride(RideID)
);

-- STAFF_RIDE (Junction Table - M:N between Staff and Ride - OPERATES relationship)
CREATE TABLE IF NOT EXISTS Staff_Ride (
    StaffID VARCHAR(20) NOT NULL,
    RideID INT NOT NULL,
    PRIMARY KEY (StaffID, RideID),
    FOREIGN KEY (StaffID) REFERENCES Staff(StaffID),
    FOREIGN KEY (RideID) REFERENCES Ride(RideID)
);

-- ============================================
-- SEED DATA
-- ============================================

-- Insert Visitors
INSERT INTO Visitor (Name, Age, Phone) VALUES
('Aarav Sharma', 28, '9876543210'),
('Priya Nair', 24, '8765432109'),
('Rohit Kumar', 35, '7654321098'),
('Meena Iyer', 22, '6543210987'),
('Vikram Das', 30, '9988776655');

-- Insert Staff
INSERT INTO Staff (StaffID, Name, Role, Salary) VALUES
('STF001', 'Arun Pillai', 'Manager', 55000.00),
('STF002', 'Divya Menon', 'Operator', 30000.00),
('STF003', 'Rajan Thampi', 'Technician', 35000.00),
('STF004', 'Latha Krishnan', 'Security', 28000.00),
('STF005', 'Suresh Babu', 'Operator', 30000.00);

-- Insert Rides
INSERT INTO Ride (RideName, RideType, Duration, IsActive) VALUES
('Recoil', 'Thrill', 3, TRUE),
('Maverick', 'Thrill', 4, TRUE),
('Wave Racer', 'Water', 5, TRUE),
('Splash Mania', 'Water', 6, TRUE),
('Kiddie Coaster', 'Kids', 2, TRUE),
('Bumper Cars', 'Family', 5, TRUE),
('Sky Wheel', 'Family', 8, TRUE),
('Aqua Loop', 'Water', 4, TRUE),
('Dragon Ride', 'Thrill', 3, TRUE),
('Carousel', 'Kids', 4, TRUE);

-- Insert Tickets
INSERT INTO Ticket (TicketType, Price, Date) VALUES
('Standard', 799.00, CURDATE()),
('Premium', 1299.00, CURDATE()),
('VIP', 1999.00, CURDATE());

-- Staff-Ride assignments
INSERT INTO Staff_Ride (StaffID, RideID) VALUES
('STF001', 1), ('STF001', 2),
('STF002', 3), ('STF002', 4),
('STF003', 5), ('STF003', 6),
('STF004', 7), ('STF004', 8),
('STF005', 9), ('STF005', 10);
