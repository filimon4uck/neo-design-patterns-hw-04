# 📢 Design Patterns – Homework 04: Singleton, Builder, Prototype

This is a homework assignment for the **Design Patterns** course.

---

## ✨ Description

In this homework, you will work on three separate examples of creational design patterns:

- **Singleton**
- **Builder**
- **Prototype**

Each example is presented as a realistic problem in a practical TypeScript context. Your task is to analyze the initial code and apply the appropriate pattern by refactoring the implementation.

---

## 📝 Pattern Tasks

### 1. Singleton

- **Problem:**  
  The `AppConfigService` class holds global settings but allows multiple instances, which leads to inconsistent configuration.

- **Task:**  
  Refactor `AppConfigService` into a singleton so that only one instance exists in the system.

- **Initial Code:**  
  `src/singleton/AppConfigService.ts`

- **Requirements:**  
  - Prevent direct instantiation via `new` outside the class.  
  - Provide a static method `getInstance()`.  
  - `main.ts` should demonstrate that all calls return the same instance.

---

### 2. Builder

- **Problem:**  
  Documents are built manually by concatenating strings, which causes code duplication and errors in structure.

- **Task:**  
  Implement a `DocumentBuilder` class that centralizes document construction logic, with methods `addHeader()`, `addBody()`, `addFooter()`, and `build()`.

- **Initial Code:**  
  `src/builder/main.ts`

- **Requirements:**  
  - `DocumentBuilder` must maintain the order of parts regardless of the method call order.  
  - `build()` returns the assembled document as a string.  
  - `main.ts` demonstrates usage of the pattern.

---

### 3. Prototype

- **Problem:**  
  In the user management system, new users often need to be created based on existing profiles with minor modifications.

- **Task:**  
  Define an interface `UserProfilePrototype` with a method `clone()`, and implement a `UserProfile` class that realizes this interface.

- **Requirements:**  
  - The `clone()` method should return a new object with a deep copy of all fields, including the nested `permissions` object.  
  - `main.ts` demonstrates creating a profile, cloning it, modifying the clone, and verifying the original remains unchanged.

---

## 🚀 How to Run

1. **Install dependencies**:
   ```bash
   npm install
2. **Run**:
   ```bash
   npx ts-node src/singleton/main.ts
   npx ts-node src/builder/main.ts
   npx ts-node src/prototype/main.ts
