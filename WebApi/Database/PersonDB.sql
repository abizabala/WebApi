CREATE Database PeopleDB;
GO

Use PeopleDB;
GO

Create Table Person (
id INT IDENTITY (1,1) PRIMARY KEY,
LastName NVARCHAR(100) NOT NULL,
FirstName NVARCHAR(100) NOT NULL,
Address NVARCHAR(200)
);

Select * From Person

Insert into Person
values
('Zabala', 'Chelxie', 'Novaliches')