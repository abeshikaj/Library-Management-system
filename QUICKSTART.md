# Quick Start Guide - Library Management System

## Step 1: Setup Database

1. Open **SQL Server Management Studio (SSMS)**
2. Connect to: `localhost` with **Windows Authentication**
3. Open the file: `Database/CreateDatabase.sql`
4. Click **Execute** or press `F5`

This creates the database and sample data.

## Step 2: Start Backend (.NET API)

Open a terminal and run:

```bash
cd Backend
dotnet run --launch-profile http
```

✅ Backend will start at: **http://localhost:5000**  
✅ Swagger UI available at: **http://localhost:5000/swagger**

## Step 3: Start Frontend (React)

Open a **new terminal** and run:

```bash
cd Frontend
npm run dev
```

✅ Frontend will start at: **http://localhost:5173**

## Step 4: Use the Application

Open your browser to: **http://localhost:5173**

### Add a Book
1. Click "**+ Add New Book**"
2. Fill in the form
3. Click "**Add Book**"

### Search Books
- Type in the search bar
- Click "**Search**"

### Filter Books
- Enter author name and click "**Filter**"
- Enter year and click "**Filter**"
- Click "**Clear Filters**" to show all

### Edit/Delete
- Click "**Edit**" to modify a book
- Click "**Delete**" to remove a book (with confirmation)

## Troubleshooting

### Backend won't start?
- Ensure SQL Server is running
- Check connection string in `Backend/appsettings.json`
- Verify database was created successfully

### Frontend can't connect?
- Ensure backend is running at port 5000
- Check browser console for errors
- Verify CORS settings

### Database connection error?
- Server name should be: `localhost`
- Authentication: Windows Authentication (Integrated Security)
- Database name: `LibraryManagementSystem`

## Default Configuration

- **Backend API**: http://localhost:5000
- **Frontend**: http://localhost:5173
- **Database Server**: localhost
- **Database Name**: LibraryManagementSystem
- **Authentication**: Windows Authentication

---

**That's it! Your Library Management System is ready to use! 📚**
