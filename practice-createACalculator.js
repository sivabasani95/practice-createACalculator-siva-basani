// Step 1: Define Functions for Each Operation

import math
import random

# Absolute Value Calculation
def calculate_absolute_value(number):
    return abs(number)

# Power Calculation
def calculate_power(base, exponent):
    return math.pow(base, exponent)

# Square Root Finder
def calculate_square_root(number):
    return math.sqrt(number)

# Maximum and Minimum Finder
def find_max_min(numbers):
    return max(numbers), min(numbers)

# Random Number Generator
def generate_random_number(start, end):
    return random.randint(start, end)

# Custom Rounding
def custom_round(number, decimals):
    return round(number, decimals)

// Step 2: Test Each Function

# Test cases
print("Absolute Value of -45.67:", calculate_absolute_value(-45.67))
print("5 raised to the power of 3:", calculate_power(5, 3))
print("Square root of 144:", calculate_square_root(144))
print("Max and Min from [3, 78, -12, 0.5, 27]:", find_max_min([3, 78, -12, 0.5, 27]))
print("Random number between 1 and 50:", generate_random_number(1, 50))
print("Round 3.141592 to 3 decimal places:", custom_round(3.141592, 3))

// Step 3: Combine into a Single Calculator Program

def calculator():
    print("Welcome to the Math Game Calculator!")
    print("Select an operation:")
    print("1. Absolute Value")
    print("2. Power Calculation")
    print("3. Square Root")
    print("4. Maximum and Minimum Finder")
    print("5. Random Number Generator")
    print("6. Custom Rounding")
    
    choice = input("Enter the number of your choice: ")

    if choice == '1':
        num = float(input("Enter a number: "))
        print("Absolute Value:", calculate_absolute_value(num))

    elif choice == '2':
        base = float(input("Enter the base: "))
        exponent = float(input("Enter the exponent: "))
        print("Result:", calculate_power(base, exponent))

    elif choice == '3':
        num = float(input("Enter a number: "))
        if num < 0:
            print("Error: Cannot compute square root of a negative number.")
        else:
            print("Square Root:", calculate_square_root(num))

    elif choice == '4':
        nums = input("Enter numbers separated by commas: ")
        num_list = [float(n.strip()) for n in nums.split(',')]
        maximum, minimum = find_max_min(num_list)
        print("Maximum:", maximum)
        print("Minimum:", minimum)

    elif choice == '5':
        start = int(input("Enter start of range: "))
        end = int(input("Enter end of range: "))
        if start > end:
            print("Error: Start of range must be less than end.")
        else:
            print("Random Number:", generate_random_number(start, end))

    elif choice == '6':
        num = float(input("Enter the number to round: "))
        decimals = int(input("Enter number of decimal places: "))
        print("Rounded Result:", custom_round(num, decimals))

    else:
        print("Invalid choice. Please select a valid operation.")

// Step 4: Run Tests

# Test the specified operations
print("---- Running Specified Test Cases ----")
print("Absolute Value of -45.67:", calculate_absolute_value(-45.67))
print("5 to the power of 3:", calculate_power(5, 3))
print("Square root of 144:", calculate_square_root(144))
max_val, min_val = find_max_min([3, 78, -12, 0.5, 27])
print("Max and Min from [3, 78, -12, 0.5, 27]:", max_val, min_val)
print("Random number between 1 and 50:", generate_random_number(1, 50))

// How to Use

calculator()  # Uncomment this to run the interactive calculator
