class Car {

    String make;
    String model;
    int year;

    Car(String make, String model, int year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    void displayDetails() {
        System.out.println("Make : " + make);
        System.out.println("Model: " + model);
        System.out.println("Year : " + year);
        System.out.println();
    }
}

public class CarDemo {

    public static void main(String[] args) {

        Car car1 = new Car("Toyota", "Fortuner", 2024);
        Car car2 = new Car("Honda", "City", 2023);

        car1.displayDetails();
        car2.displayDetails();
    }
}