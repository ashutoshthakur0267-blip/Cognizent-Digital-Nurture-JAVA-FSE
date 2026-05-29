import java.util.List;

record Person(String name, int age) {}

public class PersonRecordDemo {

    public static void main(String[] args) {

        List<Person> people = List.of(
                new Person("Ashutosh", 22),
                new Person("Rahul", 17),
                new Person("Aman", 25)
        );

        people.stream()
                .filter(p -> p.age() >= 18)
                .forEach(System.out::println);
    }
}