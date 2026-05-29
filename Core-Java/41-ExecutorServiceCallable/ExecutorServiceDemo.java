import java.util.concurrent.*;

public class ExecutorServiceDemo {

    public static void main(String[] args)
            throws Exception {

        ExecutorService executor =
                Executors.newFixedThreadPool(3);

        Callable<String> task1 =
                () -> "Task 1 Completed";

        Callable<String> task2 =
                () -> "Task 2 Completed";

        Future<String> result1 =
                executor.submit(task1);

        Future<String> result2 =
                executor.submit(task2);

        System.out.println(result1.get());
        System.out.println(result2.get());

        executor.shutdown();
    }
}