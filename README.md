# Java Beginner Project: Task Tracker

This is a beginner-friendly Java console project you can study and extend.

## What You Will Learn
- Java project structure
- Classes and objects
- Lists and loops
- Basic file read/write
- Simple menu-driven console app

## Project Structure
```text
src/
  com/beginner/tasktracker/
    Main.java
    model/Task.java
    repository/TaskRepository.java
    service/TaskService.java
    ui/ConsoleUI.java
scripts/
  compile.bat
  run.bat
data/
  tasks.txt (created automatically)
out/ (compiled classes)
```

## How To Run
From project root:

1. Compile
```bat
scripts\compile.bat
```

2. Run
```bat
scripts\run.bat
```

## Features
- Add a task
- View all tasks
- Mark task as completed
- Delete task
- Search tasks by keyword
- Save tasks to file (`data/tasks.txt`)

## Suggested Next Upgrades
- Add due dates
- Add priority (Low/Medium/High)
- Sort by completion or date
- Build a GUI version (JavaFX/Swing)
