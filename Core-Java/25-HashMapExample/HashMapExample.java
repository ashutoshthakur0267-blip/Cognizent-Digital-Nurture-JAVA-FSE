import java.util.HashMap;
import java.util.Scanner;

public class HashMapExample {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        HashMap<Integer, String> students = new HashMap<>();

        students.put(101, "Ashutosh");
        students.put(102, "Rahul");
        students.put(103, "Aman");

        System.out.print("Enter Student ID: ");
        int id = sc.nextInt();

        if(students.containsKey(id)) {
            System.out.println("Name: " + students.get(id));
        } else {
            System.out.println("Student not found");
        }
    }
}