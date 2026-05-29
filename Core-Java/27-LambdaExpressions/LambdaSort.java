import java.util.*;

public class LambdaSort {

    public static void main(String[] args) {

        List<String> names = Arrays.asList(
                "Rohit",
                "Ashutosh",
                "Virat",
                "Aman"
        );

        Collections.sort(names,
                (a, b) -> a.compareTo(b));

        System.out.println(names);
    }
}