public class TypeCastingExample {
    public static void main(String[] args) {

        double d = 10.99;
        int i = (int)d;

        System.out.println("Double Value: " + d);
        System.out.println("Converted Int: " + i);

        int num = 20;
        double value = (double) num;

        System.out.println("Integer Value: " + num);
        System.out.println("Converted Double: " + value);
    }
}