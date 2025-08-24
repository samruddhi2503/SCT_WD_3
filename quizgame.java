import java.util.*;

abstract class Question {
    String questionText;
    int points;

    Question(String questionText, int points) {
        this.questionText = questionText;
        this.points = points;
    }

    abstract int ask(Scanner sc);
}

class SingleChoiceQuestion extends Question {
    List<String> options;
    int correctAnswer;

    SingleChoiceQuestion(String questionText, List<String> options, int correctAnswer, int points) {
        super(questionText, points);
        this.options = options;
        this.correctAnswer = correctAnswer;
    }

    int ask(Scanner sc) {
        System.out.println("\n" + questionText);
        for (int i = 0; i < options.size(); i++) {
            System.out.println((i + 1) + ". " + options.get(i));
        }
        System.out.print("Enter your choice: ");
        int ans = sc.nextInt();
        sc.nextLine();
        if (ans == correctAnswer) {
            System.out.println("✅ Correct!");
            return points;
        } else {
            System.out.println("❌ Wrong! Correct answer: " + correctAnswer);
            return 0;
        }
    }
}

class MultiChoiceQuestion extends Question {
    List<String> options;
    Set<Integer> correctAnswers;

    MultiChoiceQuestion(String questionText, List<String> options, Set<Integer> correctAnswers, int points) {
        super(questionText, points);
        this.options = options;
        this.correctAnswers = correctAnswers;
    }

    int ask(Scanner sc) {
        System.out.println("\n" + questionText);
        for (int i = 0; i < options.size(); i++) {
            System.out.println((i + 1) + ". " + options.get(i));
        }
        System.out.print("Enter your choices (space separated): ");
        String[] ansArr = sc.nextLine().split(" ");
        Set<Integer> userAns = new HashSet<>();
        for (String s : ansArr) {
            if (!s.isEmpty()) {
                userAns.add(Integer.parseInt(s));
            }
        }
        if (userAns.equals(correctAnswers)) {
            System.out.println("✅ Correct!");
            return points;
        } else {
            System.out.println("❌ Wrong! Correct answers: " + correctAnswers);
            return 0;
        }
    }
}

class FillInTheBlankQuestion extends Question {
    String correctAnswer;

    FillInTheBlankQuestion(String questionText, String correctAnswer, int points) {
        super(questionText, points);
        this.correctAnswer = correctAnswer;
    }

    int ask(Scanner sc) {
        System.out.println("\n" + questionText);
        System.out.print("Your answer: ");
        String ans = sc.nextLine().trim();
        if (ans.equalsIgnoreCase(correctAnswer)) {
            System.out.println("✅ Correct!");
            return points;
        } else {
            System.out.println("❌ Wrong! Correct answer: " + correctAnswer);
            return 0;
        }
    }
}

public class quizgame {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Question> quiz = new ArrayList<>();

        quiz.add(new SingleChoiceQuestion(
                "Which language is used for Android development?",
                Arrays.asList("Python", "Java", "C++", "Ruby"),
                2,
                10
        ));

        quiz.add(new MultiChoiceQuestion(
                "Select all OOP concepts:",
                Arrays.asList("Encapsulation", "Polymorphism", "Recursion", "Inheritance"),
                new HashSet<>(Arrays.asList(1, 2, 4)),
                10
        ));

        quiz.add(new FillInTheBlankQuestion(
                "In OOP, the process of wrapping data and methods into a single unit is called ____.",
                "Encapsulation",
                10
        ));

        int score = 0;
        for (Question q : quiz) {
            score += q.ask(sc);
        }

        System.out.println("\nQuiz Over! Your final score is: " + score + "/30");
        sc.close();
    }
}
