import java.sql.*;

public class StudentDAO {

    Connection con;

    public StudentDAO() throws Exception {

        con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/college",
                "root",
                "root");
    }

    public void insertStudent(int id, String name)
            throws Exception {

        String query =
                "INSERT INTO students VALUES (?, ?)";

        PreparedStatement ps =
                con.prepareStatement(query);

        ps.setInt(1, id);
        ps.setString(2, name);

        ps.executeUpdate();

        System.out.println("Record Inserted");
    }

    public void updateStudent(int id, String name)
            throws Exception {

        String query =
                "UPDATE students SET name=? WHERE id=?";

        PreparedStatement ps =
                con.prepareStatement(query);

        ps.setString(1, name);
        ps.setInt(2, id);

        ps.executeUpdate();

        System.out.println("Record Updated");
    }

    public static void main(String[] args)
            throws Exception {

        StudentDAO dao = new StudentDAO();

        dao.insertStudent(101, "Ashutosh");
        dao.updateStudent(101, "Ashutosh Thakur");
    }
}