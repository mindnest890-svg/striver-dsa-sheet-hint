import React, { useState, useEffect } from "react";

const DSA_DATA = [
  {
    step: 1,
    title: "Basics",
    color: "#00f5d4",
    topics: [
      {
        name: "Pattern Problems",
        problems: [
          { id: 1, title: "Print Triangle/Pyramid Patterns", hint: "Use nested loops — outer loop = rows, inner loop = cols. Think: what changes per row?", example: "Input: n=4\nOutput:\n*\n**\n***\n****", tag: "Easy" },
          { id: 2, title: "Print Number Patterns", hint: "Same nested loop logic, but print the row number or column number instead of '*'", example: "Input: n=3\nOutput:\n1\n12\n123", tag: "Easy" },
          { id: 3, title: "Reverse Triangle", hint: "Start outer loop from n down to 1", example: "Input: n=3\nOutput:\n***\n**\n*", tag: "Easy" },
        ]
      },
      {
        name: "Math Basics",
        problems: [
          { id: 4, title: "Count Digits in a Number", hint: "Keep dividing by 10 and count steps, OR use log10(n)+1", example: "Input: 12345 → Output: 5", tag: "Easy" },
          { id: 5, title: "Reverse a Number", hint: "Extract last digit (n%10), build reversed number. Handle negatives.", example: "Input: 1234 → Output: 4321", tag: "Easy" },
          { id: 6, title: "Check Palindrome Number", hint: "Reverse the number, check if reversed == original", example: "Input: 121 → Output: true\nInput: 123 → Output: false", tag: "Easy" },
          { id: 7, title: "GCD / HCF of Two Numbers", hint: "Euclidean algorithm: gcd(a,b) = gcd(b, a%b). Base case: b==0 → return a", example: "Input: 12, 8 → Output: 4", tag: "Easy" },
          { id: 8, title: "Check Armstrong Number", hint: "For n digits, sum = each_digit^n. Check if sum==original number", example: "Input: 153 → 1³+5³+3³=153 → Output: true", tag: "Easy" },
          { id: 9, title: "Print All Divisors", hint: "Loop i from 1 to √n. If i divides n, both i and n/i are divisors", example: "Input: 12 → Output: 1 2 3 4 6 12", tag: "Easy" },
          { id: 10, title: "Check Prime Number", hint: "Loop i from 2 to √n. If any i divides n → not prime. Key: check up to √n only!", example: "Input: 7 → Output: Prime\nInput: 9 → Output: Not Prime", tag: "Easy" },
        ]
      },
      {
        name: "Recursion Basics",
        problems: [
          { id: 11, title: "Print 1 to N using Recursion", hint: "Base case: if i > n return. Print AFTER recursive call for reverse, BEFORE for forward", example: "Input: n=5 → Output: 1 2 3 4 5", tag: "Easy" },
          { id: 12, title: "Factorial using Recursion", hint: "fact(n) = n * fact(n-1). Base: fact(0)=1", example: "Input: 5 → Output: 120", tag: "Easy" },
          { id: 13, title: "Fibonacci using Recursion", hint: "fib(n) = fib(n-1) + fib(n-2). Base: fib(0)=0, fib(1)=1", example: "Input: 6 → Output: 0 1 1 2 3 5", tag: "Easy" },
          { id: 14, title: "Sum of First N Numbers", hint: "sum(n) = n + sum(n-1). Base: sum(0)=0", example: "Input: 5 → Output: 15", tag: "Easy" },
          { id: 15, title: "Check if Array is Sorted", hint: "If arr[i] > arr[i+1] return false, else recurse with i+1", example: "Input: [1,2,3,4] → true\nInput: [1,3,2] → false", tag: "Easy" },
        ]
      },
      {
        name: "Hashing",
        problems: [
          { id: 16, title: "Frequency of Elements", hint: "Use HashMap/dictionary. For each element, map[elem]++", example: "Input: [1,2,2,3,1] → {1:2, 2:2, 3:1}", tag: "Easy" },
          { id: 17, title: "Highest/Lowest Frequency Element", hint: "After building freq map, find max/min value in the map", example: "Input: [1,1,2,3,3,3] → Highest: 3 (freq 3)", tag: "Easy" },
        ]
      }
    ]
  },
  {
    step: 2,
    title: "Sorting",
    color: "#f72585",
    topics: [
      {
        name: "Sorting Algorithms",
        problems: [
          { id: 18, title: "Selection Sort", hint: "Find minimum in unsorted part, swap with first element of unsorted part. O(n²)", example: "Input: [64,25,12,22]\nOutput: [12,22,25,64]", tag: "Easy" },
          { id: 19, title: "Bubble Sort", hint: "Adjacent swaps — large elements bubble to end. Optimize: stop if no swap in a pass", example: "Input: [5,1,4,2]\nOutput: [1,2,4,5]", tag: "Easy" },
          { id: 20, title: "Insertion Sort", hint: "Take element, insert at correct position in sorted left part. Like sorting playing cards", example: "Input: [12,11,13,5]\nOutput: [5,11,12,13]", tag: "Easy" },
          { id: 21, title: "Merge Sort", hint: "Divide array in half, sort each half, merge sorted halves. O(n log n). Key: merge step!", example: "Input: [38,27,43,3]\nOutput: [3,27,38,43]", tag: "Medium" },
          { id: 22, title: "Quick Sort", hint: "Pick pivot, partition (smaller left, larger right), recurse. Average O(n log n)", example: "Input: [10,7,8,9,1,5]\nOutput: [1,5,7,8,9,10]", tag: "Medium" },
        ]
      }
    ]
  },
  {
    step: 3,
    title: "Arrays",
    color: "#7b2ff7",
    topics: [
      {
        name: "Easy Array Problems",
        problems: [
          { id: 23, title: "Largest Element in Array", hint: "Traverse once, keep track of max seen so far", example: "Input: [3,2,1,5,6,4] → Output: 6", tag: "Easy" },
          { id: 24, title: "Second Largest Element", hint: "Two variable approach: track largest and second largest in one pass. No sorting!", example: "Input: [12,35,1,10,34] → Output: 34", tag: "Easy" },
          { id: 25, title: "Check Array Sorted & Rotated", hint: "Count positions where arr[i] > arr[i+1]. Should be at most 1 (with wrap-around check)", example: "Input: [3,4,5,1,2] → true\nInput: [2,1,3,4] → false", tag: "Easy" },
          { id: 26, title: "Remove Duplicates from Sorted Array", hint: "Two pointer: i (slow) and j (fast). Move i only when arr[i] != arr[j]", example: "Input: [1,1,2,2,3] → Output: [1,2,3], returns 3", tag: "Easy" },
          { id: 27, title: "Left Rotate Array by One", hint: "Save first element, shift all left by 1, put saved at end", example: "Input: [1,2,3,4,5] → Output: [2,3,4,5,1]", tag: "Easy" },
          { id: 28, title: "Move Zeros to End", hint: "Two pointer: j tracks position for next non-zero. When arr[i]!=0, swap arr[i] and arr[j]", example: "Input: [0,1,0,3,12] → Output: [1,3,12,0,0]", tag: "Easy" },
          { id: 29, title: "Linear Search", hint: "Traverse array, return index when element found, -1 if not found", example: "Input: arr=[5,3,8,1], target=8 → Output: 2", tag: "Easy" },
          { id: 30, title: "Union of Two Sorted Arrays", hint: "Two pointer merge approach — advance whichever pointer has smaller element", example: "Input: [1,2,4], [2,3,4] → Output: [1,2,3,4]", tag: "Easy" },
          { id: 31, title: "Intersection of Two Sorted Arrays", hint: "Two pointers: add to result only when both elements are equal", example: "Input: [1,2,2,3], [2,2,4] → Output: [2,2]", tag: "Easy" },
          { id: 32, title: "Missing Number (1 to N)", hint: "Expected sum = n*(n+1)/2. Answer = expectedSum - actualSum. XOR trick also works!", example: "Input: [1,2,4,5], n=5 → Output: 3", tag: "Easy" },
          { id: 33, title: "Maximum Consecutive Ones", hint: "Track current streak, reset to 0 on 0. Update max each time", example: "Input: [1,1,0,1,1,1] → Output: 3", tag: "Easy" },
          { id: 34, title: "Find Number Appearing Once (Others Twice)", hint: "XOR of all elements! a^a=0, a^0=a. So duplicates cancel out", example: "Input: [4,1,2,1,2] → Output: 4", tag: "Easy" },
          { id: 35, title: "Longest Subarray with Sum K", hint: "HashMap: store prefix sum → index. Check if (prefixSum - k) exists in map", example: "Input: [1,2,3,1,1,1], k=3 → Output: 3 (subarray [1,1,1])", tag: "Easy" },
        ]
      },
      {
        name: "Medium Array Problems",
        problems: [
          { id: 36, title: "Two Sum", hint: "HashMap: for each num, check if (target-num) is in map. One pass!", example: "Input: [2,7,11,15], target=9 → Output: [0,1]", tag: "Medium" },
          { id: 37, title: "Sort Colors (Dutch National Flag)", hint: "3 pointers: lo, mid, hi. 0→swap with lo, 2→swap with hi, 1→just mid++", example: "Input: [2,0,2,1,1,0] → Output: [0,0,1,1,2,2]", tag: "Medium" },
          { id: 38, title: "Majority Element (>n/2 times)", hint: "Boyer-Moore Voting: candidate+count. If count==0 → new candidate. Verify at end", example: "Input: [2,2,1,1,1,2,2] → Output: 2", tag: "Medium" },
          { id: 39, title: "Maximum Subarray Sum (Kadane's)", hint: "Keep running sum. If sum<0 reset to 0. Update maxSum at each step. KEY ALGORITHM!", example: "Input: [-2,1,-3,4,-1,2,1,-5,4] → Output: 6 (subarray [4,-1,2,1])", tag: "Medium" },
          { id: 40, title: "Best Time to Buy & Sell Stock", hint: "Track minPrice seen so far, profit = current - minPrice. Update min as you go", example: "Input: [7,1,5,3,6,4] → Output: 5 (buy at 1, sell at 6)", tag: "Medium" },
          { id: 41, title: "Rearrange Array by Sign", hint: "Two pointer: pi for positives, ni for negatives. Place at even/odd indices", example: "Input: [3,-3,4,-2,-1,1] → Output: [3,-3,4,-2,1,-1]", tag: "Medium" },
          { id: 42, title: "Next Permutation", hint: "Find rightmost dip (arr[i]<arr[i+1]). Find next greater to right of i. Swap. Reverse suffix.", example: "Input: [1,2,3] → [1,3,2]\nInput: [3,2,1] → [1,2,3]", tag: "Medium" },
          { id: 43, title: "Leaders in Array", hint: "Traverse from right. Last element is always leader. Element is leader if > max from right", example: "Input: [16,17,4,3,5,2] → Output: [17,5,2]", tag: "Medium" },
          { id: 44, title: "Longest Consecutive Sequence", hint: "Put all in HashSet. For each num, only start counting if num-1 NOT in set", example: "Input: [100,4,200,1,3,2] → Output: 4 (1,2,3,4)", tag: "Medium" },
          { id: 45, title: "Set Matrix Zeroes", hint: "Use first row/col as markers. Two passes — mark then fill zeros", example: "Input: [[1,1,1],[1,0,1],[1,1,1]] → [[1,0,1],[0,0,0],[1,0,1]]", tag: "Medium" },
          { id: 46, title: "Rotate Matrix 90°", hint: "Step 1: Transpose (swap arr[i][j] & arr[j][i]). Step 2: Reverse each row", example: "Input: [[1,2,3],[4,5,6],[7,8,9]] → [[7,4,1],[8,5,2],[9,6,3]]", tag: "Medium" },
          { id: 47, title: "Spiral Matrix Traversal", hint: "4 boundaries: top, bottom, left, right. Shrink after each direction", example: "Input: [[1,2,3],[4,5,6],[7,8,9]] → [1,2,3,6,9,8,7,4,5]", tag: "Medium" },
        ]
      },
      {
        name: "Hard Array Problems",
        problems: [
          { id: 48, title: "Pascal's Triangle", hint: "Each element = sum of two elements above it. Row r has r elements. C(r,c) formula too", example: "Input: n=5\nOutput: Row 5 = [1,4,6,4,1]", tag: "Hard" },
          { id: 49, title: "Majority Element II (>n/3 times)", hint: "Extended Boyer-Moore with 2 candidates. At most 2 elements can appear >n/3 times", example: "Input: [1,1,1,3,3,2,2,2] → Output: [1,2]", tag: "Hard" },
          { id: 50, title: "3Sum", hint: "Sort. Fix first element, use two pointer for remaining two. Skip duplicates carefully", example: "Input: [-1,0,1,2,-1,-4] → [[-1,-1,2],[-1,0,1]]", tag: "Hard" },
          { id: 51, title: "4Sum", hint: "Sort. Two outer loops + two pointer inside. Skip all duplicates at each level", example: "Input: [1,0,-1,0,-2,2], target=0 → [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]", tag: "Hard" },
          { id: 52, title: "Largest Subarray with 0 Sum", hint: "Prefix sum + HashMap. If same prefix sum seen twice, subarray between = 0 sum", example: "Input: [15,-2,2,-8,1,7,10,23] → Output: 5", tag: "Hard" },
          { id: 53, title: "Count Subarrays with XOR = K", hint: "Prefix XOR + HashMap. Look for (prefixXOR ^ k) in map", example: "Input: [4,2,2,6,4], k=6 → Output: 4", tag: "Hard" },
          { id: 54, title: "Merge Overlapping Intervals", hint: "Sort by start. For each interval, merge if start ≤ prev end, else add to result", example: "Input: [[1,3],[2,6],[8,10],[15,18]] → [[1,6],[8,10],[15,18]]", tag: "Hard" },
          { id: 55, title: "Merge Two Sorted Arrays (No Extra Space)", hint: "Compare last of arr1 with first of arr2. Swap if needed. Sort both. Gap method (Shell sort)", example: "Input: [1,3,5], [2,4,6] → [1,2,3], [4,5,6]", tag: "Hard" },
          { id: 56, title: "Find Missing and Repeating Number", hint: "Use XOR: find XOR of all 1..n and array, then split based on set bit", example: "Input: [3,1,2,5,3] → Missing: 4, Repeating: 3", tag: "Hard" },
          { id: 57, title: "Count Inversions in Array", hint: "Modified Merge Sort — during merge, if left[i]>right[j], all remaining left elements form inversions", example: "Input: [2,4,1,3,5] → Output: 3 (pairs: (2,1),(4,1),(4,3))", tag: "Hard" },
          { id: 58, title: "Maximum Product Subarray", hint: "Track both maxProduct and minProduct (negative*negative = positive!). Reset on 0", example: "Input: [2,3,-2,4] → Output: 6 (subarray [2,3])", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 4,
    title: "Binary Search",
    color: "#ff9f1c",
    topics: [
      {
        name: "BS on Arrays",
        problems: [
          { id: 59, title: "Binary Search Basics", hint: "mid = lo + (hi-lo)/2. If arr[mid]==target found. If arr[mid]<target, lo=mid+1, else hi=mid-1", example: "Input: [1,3,5,7,9], target=5 → Output: 2 (index)", tag: "Easy" },
          { id: 60, title: "Lower Bound", hint: "First index where arr[index] >= target. Modify BS: when arr[mid]>=target, hi=mid", example: "Input: [1,2,3,3,5], target=3 → Output: 2", tag: "Easy" },
          { id: 61, title: "Upper Bound", hint: "First index where arr[index] > target. When arr[mid]>target, hi=mid", example: "Input: [1,2,3,3,5], target=3 → Output: 4", tag: "Easy" },
          { id: 62, title: "Search in Rotated Sorted Array", hint: "Find which half is sorted. If target in sorted half, search there. Else other half", example: "Input: [4,5,6,7,0,1,2], target=0 → Output: 4", tag: "Medium" },
          { id: 63, title: "Find Peak Element", hint: "Mid element > neighbors → peak. If arr[mid]<arr[mid+1], peak is on right half", example: "Input: [1,2,3,1] → Output: 2 (index of 3)", tag: "Medium" },
          { id: 64, title: "Kth Missing Positive Number", hint: "BS on the missing count. missingCount at pos i = arr[i] - (i+1)", example: "Input: [2,3,4,7,11], k=5 → Output: 9", tag: "Medium" },
          { id: 65, title: "Minimum in Rotated Sorted Array", hint: "Sorted half always has its start as minimum. Check which half is sorted, min is leftmost of sorted half", example: "Input: [3,4,5,1,2] → Output: 1", tag: "Medium" },
          { id: 66, title: "Single Element in Sorted Array", hint: "Pairs break after the single element. On even index: if arr[i]==arr[i+1], single is on right", example: "Input: [1,1,2,3,3,4,4,8,8] → Output: 2", tag: "Medium" },
          { id: 67, title: "Median of Two Sorted Arrays", hint: "BS on smaller array. Partition such that left half count = right half count. Tricky but elegant!", example: "Input: [1,3], [2] → Output: 2.0", tag: "Hard" },
        ]
      },
      {
        name: "BS on Answers",
        problems: [
          { id: 68, title: "Kth Element of Two Sorted Arrays", hint: "Binary search on the partition — similar to median of two sorted arrays", example: "Input: [2,3,6,7,9], [1,4,8,10], k=5 → Output: 6", tag: "Hard" },
          { id: 69, title: "Aggressive Cows", hint: "BS on minimum distance. For a given distance, greedily check if k cows can be placed", example: "Input: stalls=[1,2,4,8,9], k=3 → Output: 3", tag: "Hard" },
          { id: 70, title: "Book Allocation Problem", hint: "BS on maximum pages. Check if m students can read with given max pages each (greedy check)", example: "Input: [12,34,67,90], m=2 → Output: 113", tag: "Hard" },
          { id: 71, title: "Minimize Max Distance to Gas Station", hint: "BS on the answer (max distance). Binary search on real numbers!", example: "Input: [1,2,3,4,5,6,7,8,9,10], k=9 → Output: 1.0", tag: "Hard" },
          { id: 72, title: "Kth Largest Element in a Stream", hint: "Use min-heap of size k. Top of heap is kth largest", example: "Input: stream=[4,5,8,2], k=3 → each query returns kth largest", tag: "Medium" },
        ]
      }
    ]
  },
  {
    step: 5,
    title: "Strings",
    color: "#06d6a0",
    topics: [
      {
        name: "Basic String Problems",
        problems: [
          { id: 73, title: "Reverse a String", hint: "Two pointer: swap chars from both ends moving inward", example: "Input: 'hello' → Output: 'olleh'", tag: "Easy" },
          { id: 74, title: "Check Palindrome String", hint: "Two pointer check OR reverse and compare", example: "Input: 'racecar' → true\nInput: 'hello' → false", tag: "Easy" },
          { id: 75, title: "Largest Odd Number in String", hint: "Traverse from right, find first odd digit — substring from start to that position", example: "Input: '52' → '5'\nInput: '4206' → ''", tag: "Easy" },
          { id: 76, title: "Longest Common Prefix", hint: "Sort strings. Compare only first and last — common prefix of these is answer", example: "Input: ['flower','flow','flight'] → 'fl'", tag: "Easy" },
          { id: 77, title: "Isomorphic Strings", hint: "Two hashmaps: s→t mapping AND t→s mapping. Both must be consistent", example: "Input: s='egg', t='add' → true\nInput: s='foo', t='bar' → false", tag: "Easy" },
          { id: 78, title: "Rotate String", hint: "s2 is rotation of s1 if s2 is substring of s1+s1", example: "Input: s='abcde', goal='cdeab' → true", tag: "Easy" },
          { id: 79, title: "Anagram Check", hint: "Sort both strings and compare OR frequency array of 26 chars", example: "Input: 'anagram','nagaram' → true\nInput: 'rat','car' → false", tag: "Easy" },
          { id: 80, title: "Count Vowels", hint: "Check each char against set {'a','e','i','o','u'}", example: "Input: 'Hello World' → Output: 3", tag: "Easy" },
        ]
      },
      {
        name: "Medium/Hard String Problems",
        problems: [
          { id: 81, title: "Longest Palindromic Substring", hint: "Expand from center — try each char as center, expand while palindrome. O(n²)", example: "Input: 'babad' → 'bab' or 'aba'", tag: "Medium" },
          { id: 82, title: "Count Palindromic Substrings", hint: "Same expand from center. Count all valid expansions", example: "Input: 'abc' → 3\nInput: 'aaa' → 6", tag: "Medium" },
          { id: 83, title: "Reverse Words in String", hint: "Split by spaces, reverse array, rejoin. Handle multiple spaces!", example: "Input: 'the sky is blue' → 'blue is sky the'", tag: "Medium" },
          { id: 84, title: "Longest Substring Without Repeating Chars", hint: "Sliding window + HashSet. When duplicate found, shrink window from left", example: "Input: 'abcabcbb' → 3 ('abc')", tag: "Medium" },
          { id: 85, title: "Minimum Window Substring", hint: "Sliding window. Expand right to include all chars. Shrink left when valid. Track min window", example: "Input: s='ADOBECODEBANC', t='ABC' → 'BANC'", tag: "Hard" },
          { id: 86, title: "String to Integer (atoi)", hint: "Handle whitespace, sign, overflow, non-digit chars in order", example: "Input: '   -42' → -42\nInput: '4193 with words' → 4193", tag: "Medium" },
          { id: 87, title: "Roman to Integer", hint: "If current value < next value, subtract it. Otherwise add it", example: "Input: 'MCMXCIV' → 1994", tag: "Medium" },
          { id: 88, title: "Integer to Roman", hint: "Greedy: use largest possible symbol, subtract its value, repeat", example: "Input: 1994 → 'MCMXCIV'", tag: "Medium" },
          { id: 89, title: "KMP Pattern Matching", hint: "Build LPS (Longest Proper Prefix which is Suffix) array. Use it to skip redundant comparisons", example: "Input: text='AABAC', pattern='AAB' → found at index 0", tag: "Hard" },
          { id: 90, title: "Z-Algorithm", hint: "Z[i] = length of longest substring starting from i which is also prefix of string", example: "Input: 'aabxaa' → Z=[6,1,0,0,2,1]", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 6,
    title: "Linked List",
    color: "#f9c74f",
    topics: [
      {
        name: "LL Basics",
        problems: [
          { id: 91, title: "Traversal and Insertion", hint: "Understand node structure: data + next pointer. Maintain head. Insert at head: newNode.next=head", example: "Input: 1→2→3, insert 0 at head → 0→1→2→3", tag: "Easy" },
          { id: 92, title: "Delete Node", hint: "prev.next = curr.next. For head deletion: head = head.next", example: "Input: 1→2→3→4, delete 3 → 1→2→4", tag: "Easy" },
          { id: 93, title: "Reverse Linked List", hint: "3 pointers: prev=null, curr=head, next=null. Iteratively flip links. KEY PROBLEM!", example: "Input: 1→2→3→4→5 → Output: 5→4→3→2→1", tag: "Easy" },
          { id: 94, title: "Find Middle of Linked List", hint: "Slow-fast pointer! Slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at middle", example: "Input: 1→2→3→4→5 → Output: 3", tag: "Easy" },
          { id: 95, title: "Merge Two Sorted Linked Lists", hint: "Compare heads, attach smaller one. Recursion makes this elegant", example: "Input: 1→2→4, 1→3→4 → 1→1→2→3→4→4", tag: "Easy" },
          { id: 96, title: "Delete Nth Node From End", hint: "Two pointers: move first n steps ahead. Then move both till first reaches end. Delete second's next", example: "Input: 1→2→3→4→5, n=2 → 1→2→3→5", tag: "Medium" },
          { id: 97, title: "Detect Loop in Linked List", hint: "Floyd's cycle detection: slow+fast pointers. If they meet, cycle exists!", example: "Input: 3→2→0→-4→(back to 2) → Output: true, cycle at node 2", tag: "Medium" },
          { id: 98, title: "Find Starting Point of Loop", hint: "After Floyd's detection, put one pointer at head. Move both one step at a time. They meet at loop start!", example: "Same as above, output: node with value 2", tag: "Medium" },
          { id: 99, title: "Check Palindrome Linked List", hint: "Find middle, reverse second half, compare with first half", example: "Input: 1→2→2→1 → true\nInput: 1→2→3 → false", tag: "Medium" },
        ]
      },
      {
        name: "LL Medium/Hard",
        problems: [
          { id: 100, title: "Segregate Odd/Even Nodes", hint: "Two separate lists: odd-indexed and even-indexed. Attach even list after odd list", example: "Input: 1→2→3→4→5 → 1→3→5→2→4", tag: "Medium" },
          { id: 101, title: "Remove Duplicates from Sorted LL", hint: "If curr.val == curr.next.val, skip curr.next", example: "Input: 1→1→2→3→3 → 1→2→3", tag: "Easy" },
          { id: 102, title: "Add Two Numbers as Linked Lists", hint: "Add digit by digit, carry forward. Remember to handle final carry!", example: "Input: 2→4→3, 5→6→4 → 7→0→8 (342+465=807)", tag: "Medium" },
          { id: 103, title: "Intersection of Two Linked Lists", hint: "Two pointers. When one reaches null, redirect to head of other. They meet at intersection!", example: "Input: A: 4→1→8→4→5, B: 5→6→1→8→4→5 → Node with value 8", tag: "Medium" },
          { id: 104, title: "Sort Linked List", hint: "Merge sort on LL: find middle, split, sort each, merge. O(n log n)", example: "Input: 4→2→1→3 → 1→2→3→4", tag: "Medium" },
          { id: 105, title: "Flatten a Linked List", hint: "Each node has down pointer. Merge two sorted lists repeatedly", example: "Complex nested LL → sorted flat LL", tag: "Hard" },
          { id: 106, title: "Rotate Linked List by K", hint: "Make it circular, find new tail (length-k-1 from start), break circle there", example: "Input: 1→2→3→4→5, k=2 → 4→5→1→2→3", tag: "Medium" },
          { id: 107, title: "Copy List with Random Pointer", hint: "3 passes: create copies, assign random pointers, separate lists. OR use HashMap", example: "Deep copy LL where each node has next + random pointer", tag: "Hard" },
          { id: 108, title: "Reverse Nodes in K-Group", hint: "Reverse k nodes, link with rest. Recursively handle remaining", example: "Input: 1→2→3→4→5, k=2 → 2→1→4→3→5", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 7,
    title: "Recursion & Backtracking",
    color: "#48cae4",
    topics: [
      {
        name: "Recursion",
        problems: [
          { id: 109, title: "Subset Sum", hint: "At each index: include element OR exclude it. Two recursive calls", example: "Input: [3,1,2] → [0,1,2,3,3,4,5,6]", tag: "Medium" },
          { id: 110, title: "Subsets II (With Duplicates)", hint: "Sort first. Skip duplicates at same level of recursion tree", example: "Input: [1,2,2] → [[],[1],[1,2],[1,2,2],[2],[2,2]]", tag: "Medium" },
          { id: 111, title: "Print All Permutations", hint: "At each position, try every unused element (using freq array or swap approach)", example: "Input: [1,2,3] → 6 permutations", tag: "Medium" },
          { id: 112, title: "Combination Sum I", hint: "Element can be reused. Sort. Try including current element (don't move index) or skip (move index)", example: "Input: [2,3,6,7], target=7 → [[2,2,3],[7]]", tag: "Medium" },
          { id: 113, title: "Combination Sum II", hint: "Each element used once. Sort. Skip duplicates at same recursion level", example: "Input: [10,1,2,7,6,1,5], target=8 → [[1,1,6],[1,2,5],[1,7],[2,6]]", tag: "Medium" },
          { id: 114, title: "Palindrome Partitioning", hint: "Try every prefix. If palindrome, recurse on suffix. Backtrack by removing last element", example: "Input: 'aab' → [['a','a','b'],['aa','b']]", tag: "Medium" },
          { id: 115, title: "Letter Combinations of Phone Number", hint: "Map digits to letters. For each digit, append each letter and recurse", example: "Input: '23' → ['ad','ae','af','bd','be','bf','cd','ce','cf']", tag: "Medium" },
        ]
      },
      {
        name: "Backtracking",
        problems: [
          { id: 116, title: "N-Queens Problem", hint: "Place queen in each column of current row. Check if safe (no conflict in col/diag/anti-diag)", example: "Input: n=4 → 2 solutions: [['.Q..','...Q','Q...','..Q.'],[...]]", tag: "Hard" },
          { id: 117, title: "Sudoku Solver", hint: "For empty cell, try 1-9. Check if valid in row/col/3x3 box. Backtrack if stuck", example: "Input: incomplete 9x9 grid → completed valid grid", tag: "Hard" },
          { id: 118, title: "Word Search", hint: "DFS from each cell. Mark visited, explore 4 directions, unmark on backtrack", example: "Input: board + word 'ABCCED' → true", tag: "Medium" },
          { id: 119, title: "Rat in a Maze", hint: "Try all 4 directions. Mark current cell visited. Backtrack if stuck", example: "Input: maze grid → all paths from (0,0) to (n-1,n-1)", tag: "Medium" },
          { id: 120, title: "M-Coloring Problem", hint: "Try each color for current node. If no conflict with neighbors, recurse to next node", example: "Input: graph + m colors → true/false if coloring possible", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 8,
    title: "Bit Manipulation",
    color: "#e07a5f",
    topics: [
      {
        name: "Bit Tricks",
        problems: [
          { id: 121, title: "Check if Bit is Set", hint: "(n >> i) & 1 == 1 checks if ith bit is set", example: "Input: n=13 (1101), i=2 → Output: true (bit 2 is set)", tag: "Easy" },
          { id: 122, title: "Set/Unset/Toggle Bit", hint: "Set: n | (1<<i). Unset: n & ~(1<<i). Toggle: n ^ (1<<i)", example: "Input: n=10 (1010), set bit 2 → 14 (1110)", tag: "Easy" },
          { id: 123, title: "Count Set Bits", hint: "Brian Kernighan: n & (n-1) removes rightmost set bit. Count until n==0", example: "Input: 13 (1101) → Output: 3", tag: "Easy" },
          { id: 124, title: "Power of 2 Check", hint: "n & (n-1) == 0 (and n > 0). Powers of 2 have exactly one set bit", example: "Input: 16 → true\nInput: 15 → false", tag: "Easy" },
          { id: 125, title: "XOR of Numbers in Range [L,R]", hint: "XOR(1..R) ^ XOR(1..L-1). XOR(1..n) has a pattern: n, 1, n+1, 0 (cyclic mod 4)", example: "Input: L=4, R=8 → Output: 8", tag: "Medium" },
          { id: 126, title: "Two Numbers Appearing Odd Times", hint: "XOR all → x^y. Find any set bit. Divide into two groups by that bit. XOR each group", example: "Input: [2,4,7,9,2,4,11,9,11,7,25,19] → 25, 19", tag: "Hard" },
          { id: 127, title: "Minimum XOR Pair in Array", hint: "Sort array. XOR of adjacent elements in sorted array gives minimum XOR", example: "Input: [1,2,3,4] → Output: 1 (XOR of 2&3 or 3&4)", tag: "Medium" },
        ]
      }
    ]
  },
  {
    step: 9,
    title: "Stack & Queue",
    color: "#b7e4c7",
    topics: [
      {
        name: "Stack Problems",
        problems: [
          { id: 128, title: "Valid Parentheses", hint: "Push open brackets. On close bracket, check if top matches. Stack empty at end = valid", example: "Input: '()[]{}' → true\nInput: '([)]' → false", tag: "Easy" },
          { id: 129, title: "Next Greater Element", hint: "Monotonic stack! Maintain decreasing stack. When you find greater element, pop and assign", example: "Input: [4,5,2,25] → [5,25,25,-1]", tag: "Medium" },
          { id: 130, title: "Previous Greater Element", hint: "Same as NGE but traverse from left. Maintain decreasing stack", example: "Input: [10,4,2,20,40,12,23] → [-1,10,4,-1,-1,40,40]", tag: "Medium" },
          { id: 131, title: "Next Smaller Element", hint: "Monotonic increasing stack. Pop when current < stack top", example: "Input: [4,8,5,2,25] → [2,5,2,-1,-1]", tag: "Medium" },
          { id: 132, title: "Largest Rectangle in Histogram", hint: "Monotonic stack. For each bar, find left and right smaller bar boundaries. Area = height * width", example: "Input: [2,1,5,6,2,3] → Output: 10", tag: "Hard" },
          { id: 133, title: "Trapping Rainwater", hint: "Water at pos i = min(maxLeft[i], maxRight[i]) - height[i]. Precompute left/right max arrays", example: "Input: [0,1,0,2,1,0,1,3,2,1,2,1] → Output: 6", tag: "Hard" },
          { id: 134, title: "Min Stack (getMin in O(1))", hint: "Store (value, currentMin) pairs. Or store encoded values to avoid extra space", example: "push(-2),push(0),push(-3),getMin()→-3,pop(),getMin()→-2", tag: "Medium" },
          { id: 135, title: "Implement Stack using Queues", hint: "During push: enqueue all elements, dequeue and re-enqueue to put new element at front", example: "Stack operations using only queue operations", tag: "Easy" },
          { id: 136, title: "Implement Queue using Stacks", hint: "Two stacks. Push to stack1. Pop: transfer all to stack2 if empty, then pop from stack2", example: "Queue operations using only stack operations", tag: "Easy" },
          { id: 137, title: "Celebrity Problem", hint: "Two pointer: if A knows B, A can't be celebrity. If A doesn't know B, B can't be celebrity", example: "Input: knows matrix → celebrity index or -1", tag: "Medium" },
        ]
      },
      {
        name: "Queue/Deque Problems",
        problems: [
          { id: 138, title: "Sliding Window Maximum", hint: "Deque stores indices in decreasing order of values. Remove out-of-window and smaller elements", example: "Input: [1,3,-1,-3,5,3,6,7], k=3 → [3,3,5,5,6,7]", tag: "Hard" },
          { id: 139, title: "LRU Cache", hint: "HashMap + Doubly Linked List. Map stores key→node. DLL maintains access order", example: "capacity=2, get/put operations → O(1) each", tag: "Hard" },
          { id: 140, title: "LFU Cache", hint: "Two HashMaps + Min frequency tracking. More complex than LRU", example: "capacity=2, operations → evict least frequently used", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 10,
    title: "Trees",
    color: "#9b5de5",
    topics: [
      {
        name: "Tree Traversals",
        problems: [
          { id: 141, title: "Inorder Traversal (Left-Root-Right)", hint: "Recursive: left, print, right. Iterative: use stack, go left first", example: "Input: [1,2,3,4,5] → Output: [4,2,5,1,3]", tag: "Easy" },
          { id: 142, title: "Preorder Traversal (Root-Left-Right)", hint: "Recursive: print, left, right. Iterative: push right first, then left onto stack", example: "Input: BST → Output: root first, then left subtree, right subtree", tag: "Easy" },
          { id: 143, title: "Postorder Traversal (Left-Right-Root)", hint: "Iterative trick: reverse of modified preorder (root-right-left reversed = left-right-root)", example: "Input: [1,2,3] → Output: [2,3,1]", tag: "Easy" },
          { id: 144, title: "Level Order Traversal (BFS)", hint: "Queue-based. Process level by level. Track level size for level-by-level output", example: "Input: [3,9,20,null,null,15,7] → [[3],[9,20],[15,7]]", tag: "Easy" },
          { id: 145, title: "Vertical Order Traversal", hint: "Assign horizontal distance (hd) to nodes. BFS with (node, hd, level). Sort by hd, level, value", example: "Input: Binary tree → nodes grouped by vertical line", tag: "Hard" },
        ]
      },
      {
        name: "Tree Properties",
        problems: [
          { id: 146, title: "Height of Binary Tree", hint: "Height = 1 + max(height(left), height(right)). Base: null → -1 or 0", example: "Input: [3,9,20,null,null,15,7] → Output: 2", tag: "Easy" },
          { id: 147, title: "Diameter of Binary Tree", hint: "At each node: diameter through it = leftHeight + rightHeight. Track global max", example: "Input: [1,2,3,4,5] → Output: 3", tag: "Easy" },
          { id: 148, title: "Check Balanced Binary Tree", hint: "At each node, check |leftH - rightH| ≤ 1. Use -1 as sentinel for unbalanced. One-pass!", example: "Input: [3,9,20,null,null,15,7] → true", tag: "Medium" },
          { id: 149, title: "Lowest Common Ancestor", hint: "If both nodes in different subtrees, current is LCA. If both in one subtree, recurse there", example: "Input: tree, p=5, q=1 → Output: 3 (root)", tag: "Medium" },
          { id: 150, title: "Max Path Sum in Binary Tree", hint: "At each node: max gain = node.val + max(0, leftGain, rightGain). Path sum = node + left + right gains", example: "Input: [-10,9,20,null,null,15,7] → Output: 42", tag: "Hard" },
          { id: 151, title: "Zigzag Level Order Traversal", hint: "BFS with level parity. Even levels: left-to-right. Odd levels: right-to-left (use deque)", example: "Input: [3,9,20,null,null,15,7] → [[3],[20,9],[15,7]]", tag: "Medium" },
          { id: 152, title: "Symmetric Tree", hint: "Check if left.val==right.val AND left.left mirrors right.right AND left.right mirrors right.left", example: "Input: [1,2,2,3,4,4,3] → true", tag: "Easy" },
          { id: 153, title: "Count Nodes in Complete Binary Tree", hint: "Count levels. Rightmost reachable level from root left vs right. Binary search on last level", example: "Input: complete BT → Output: exact count in O(log²n)", tag: "Medium" },
        ]
      },
      {
        name: "BST Problems",
        problems: [
          { id: 154, title: "Search in BST", hint: "If target < node.val, go left. If > go right. BST property makes this O(h)", example: "Input: BST, val=5 → subtree rooted at 5", tag: "Easy" },
          { id: 155, title: "Insert into BST", hint: "Find correct position (same as search but insert when null found)", example: "Input: BST + val=5 → BST with 5 inserted", tag: "Easy" },
          { id: 156, title: "Delete from BST", hint: "3 cases: leaf (remove), one child (replace), two children (replace with inorder successor)", example: "Input: BST, delete node 3 → restructured BST", tag: "Medium" },
          { id: 157, title: "Kth Smallest in BST", hint: "Inorder traversal of BST is sorted! Count to kth element during inorder", example: "Input: BST, k=3 → 3rd smallest value", tag: "Medium" },
          { id: 158, title: "Validate BST", hint: "Each node must be within (min, max) range. Left: max=node.val, Right: min=node.val", example: "Input: [2,1,3] → true\nInput: [5,1,4,null,null,3,6] → false", tag: "Medium" },
          { id: 159, title: "Two Sum in BST", hint: "Inorder gives sorted array, then two sum. OR use BST iterator with reverse iterator", example: "Input: BST, target=9 → true if any two nodes sum to 9", tag: "Medium" },
          { id: 160, title: "Flatten BST to Sorted LL", hint: "Reverse inorder traversal. Keep track of previously processed node as right pointer", example: "BST → sorted doubly linked list using existing pointers", tag: "Medium" },
        ]
      }
    ]
  },
  {
    step: 11,
    title: "Graphs",
    color: "#ff6b6b",
    topics: [
      {
        name: "Graph Fundamentals",
        problems: [
          { id: 161, title: "BFS of Graph", hint: "Queue + visited array. Start from source, process neighbors level by level", example: "Input: graph, source=0 → BFS order", tag: "Easy" },
          { id: 162, title: "DFS of Graph", hint: "Recursive/stack + visited. Visit all unvisited neighbors before backtracking", example: "Input: graph, source=0 → DFS order", tag: "Easy" },
          { id: 163, title: "Detect Cycle in Undirected Graph", hint: "BFS/DFS: if neighbor is visited AND not parent → cycle detected", example: "Input: graph → true/false", tag: "Medium" },
          { id: 164, title: "Detect Cycle in Directed Graph", hint: "DFS: track recursion stack separately. Visited + inStack arrays", example: "Input: directed graph → true/false", tag: "Medium" },
          { id: 165, title: "Topological Sort (DFS)", hint: "DFS. After visiting all descendants, push node to stack. Reverse = topo order", example: "Input: DAG → linear ordering where all edges go forward", tag: "Medium" },
          { id: 166, title: "Topological Sort (Kahn's BFS)", hint: "Start with nodes of indegree 0. Process, reduce neighbors' indegree. Add 0-indegree to queue", example: "Same as above, different approach", tag: "Medium" },
          { id: 167, title: "Number of Connected Components", hint: "Run DFS/BFS from each unvisited node. Count how many times you start fresh", example: "Input: n=5, edges=[[0,1],[1,2],[3,4]] → Output: 2", tag: "Medium" },
          { id: 168, title: "Bipartite Graph Check", hint: "2-color using BFS. If same-colored neighbor found → not bipartite", example: "Input: graph → true/false (can be 2-colored)", tag: "Medium" },
        ]
      },
      {
        name: "Shortest Path",
        problems: [
          { id: 169, title: "Dijkstra's Algorithm", hint: "Priority queue (min-heap). Relax edges greedily. Works for non-negative weights only", example: "Input: weighted graph, source → shortest distance to all nodes", tag: "Medium" },
          { id: 170, title: "Bellman-Ford Algorithm", hint: "Relax all edges V-1 times. Can handle negative weights! Detect negative cycle on Vth pass", example: "Input: graph with negative edges → distances or 'negative cycle'", tag: "Medium" },
          { id: 171, title: "Floyd-Warshall (All Pairs)", hint: "dp[i][j][k] = min dist i to j using nodes 0..k as intermediates", example: "Input: adjacency matrix → all-pairs shortest path matrix", tag: "Hard" },
          { id: 172, title: "Shortest Path in Binary Matrix", hint: "BFS on grid. Move in 8 directions. BFS guarantees shortest path for unweighted", example: "Input: binary grid → shortest path length from [0,0] to [n-1,n-1]", tag: "Medium" },
          { id: 173, title: "Word Ladder", hint: "BFS where each state is a word. Try changing each character 'a'-'z'. Use HashSet for fast lookup", example: "Input: beginWord='hit', endWord='cog', wordList → 5", tag: "Hard" },
        ]
      },
      {
        name: "Advanced Graph",
        problems: [
          { id: 174, title: "Minimum Spanning Tree (Prim's)", hint: "Greedy. Always add cheapest edge connecting visited to unvisited. Use min-heap", example: "Input: weighted graph → MST with minimum total edge weight", tag: "Hard" },
          { id: 175, title: "Minimum Spanning Tree (Kruskal's)", hint: "Sort edges. Add edge if it doesn't form cycle (use Union-Find DSU to detect cycles)", example: "Same result as Prim's, different approach", tag: "Hard" },
          { id: 176, title: "Strongly Connected Components (Kosaraju's)", hint: "1. DFS, push to stack. 2. Transpose graph. 3. DFS in stack order on transposed graph", example: "Input: directed graph → groups of SCCs", tag: "Hard" },
          { id: 177, title: "Articulation Points & Bridges", hint: "Tarjan's algorithm. Track discovery time and low values. Bridge: low[v] > disc[u]", example: "Input: undirected graph → critical nodes/edges", tag: "Hard" },
          { id: 178, title: "Number of Islands", hint: "DFS/BFS from each unvisited '1'. Mark all connected '1's as visited. Count DFS starts", example: "Input: 2D grid of '0' and '1' → number of islands", tag: "Medium" },
          { id: 179, title: "Alien Dictionary (Topo Sort)", hint: "Compare adjacent words to derive character ordering. Run topological sort on char graph", example: "Input: sorted alien dictionary → character order", tag: "Hard" },
          { id: 180, title: "Course Schedule (Cycle Detection in DAG)", hint: "If cycle exists in prerequisite graph, can't complete all courses. Topo sort approach", example: "Input: numCourses=2, prerequisites=[[1,0]] → true", tag: "Medium" },
        ]
      }
    ]
  },
  {
    step: 12,
    title: "Dynamic Programming",
    color: "#ffd166",
    topics: [
      {
        name: "1D DP",
        problems: [
          { id: 181, title: "Climbing Stairs", hint: "dp[i] = dp[i-1] + dp[i-2]. Same as Fibonacci! Base: dp[1]=1, dp[2]=2", example: "Input: n=3 → Output: 3 (1+1+1, 1+2, 2+1)", tag: "Easy" },
          { id: 182, title: "Frog Jump (Min Cost)", hint: "dp[i] = min(dp[i-1]+|h[i]-h[i-1]|, dp[i-2]+|h[i]-h[i-2]|)", example: "Input: [10,20,30,10] → Output: 20", tag: "Easy" },
          { id: 183, title: "Frog Jump with K Steps", hint: "dp[i] = min over j from 1 to k of (dp[i-j] + |h[i]-h[i-j]|)", example: "Input: heights, k=3 → min cost to reach end", tag: "Medium" },
          { id: 184, title: "Maximum Sum of Non-Adjacent Elements", hint: "dp[i] = max(dp[i-1], dp[i-2] + arr[i]). Pick or skip current", example: "Input: [3,2,7,10] → Output: 13 (3+10)", tag: "Medium" },
          { id: 185, title: "House Robber II (Circular)", hint: "Run house robber on arr[0..n-2] AND arr[1..n-1]. Take max of both", example: "Input: [2,3,2] → Output: 3", tag: "Medium" },
          { id: 186, title: "Minimum Path Sum in Grid", hint: "dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1]). Fill row by row", example: "Input: [[1,3,1],[1,5,1],[4,2,1]] → Output: 7", tag: "Medium" },
        ]
      },
      {
        name: "DP on Strings",
        problems: [
          { id: 187, title: "Longest Common Subsequence", hint: "dp[i][j]: LCS of s1[0..i] and s2[0..j]. If chars match: 1+dp[i-1][j-1]. Else max(dp[i-1][j], dp[i][j-1])", example: "Input: 'abcde','ace' → Output: 3 ('ace')", tag: "Medium" },
          { id: 188, title: "Longest Common Substring", hint: "dp[i][j]: if s1[i]==s2[j]: dp[i-1][j-1]+1, else 0. Track max", example: "Input: 'abcde','abfce' → Output: 2 ('ab')", tag: "Medium" },
          { id: 189, title: "Edit Distance", hint: "dp[i][j]: min operations to convert s1[0..i] to s2[0..j]. 3 operations: insert, delete, replace", example: "Input: 'horse','ros' → Output: 3", tag: "Hard" },
          { id: 190, title: "Longest Palindromic Subsequence", hint: "LPS(s) = LCS(s, reverse(s))", example: "Input: 'bbbab' → Output: 4 ('bbbb')", tag: "Medium" },
          { id: 191, title: "Minimum Insertions to Make Palindrome", hint: "minInsertions = len - LPS. (Minimum chars to add = chars not in LPS)", example: "Input: 'abcaa' → Output: 2", tag: "Medium" },
          { id: 192, title: "Wildcard Matching", hint: "dp[i][j]: does pattern[0..i] match string[0..j]. '*' matches empty or any sequence", example: "Input: s='aa', p='a*' → true", tag: "Hard" },
          { id: 193, title: "Regex Matching", hint: "Like wildcard but 'x*' means zero or more x. Handle 'x*' pair as unit", example: "Input: s='aa', p='a*' → true\nInput: s='ab', p='.*' → true", tag: "Hard" },
        ]
      },
      {
        name: "Knapsack & Classic DP",
        problems: [
          { id: 194, title: "0/1 Knapsack", hint: "dp[i][w]: max value with first i items and capacity w. Include or exclude each item", example: "Input: wt=[1,3,4,5], val=[1,4,5,7], W=7 → Output: 9", tag: "Medium" },
          { id: 195, title: "Unbounded Knapsack", hint: "Same as 0/1 but can reuse items. dp[w] = max(dp[w], val[i]+dp[w-wt[i]])", example: "Input: same items, unlimited quantity", tag: "Medium" },
          { id: 196, title: "Coin Change (Minimum Coins)", hint: "dp[i] = min coins to make amount i. For each coin: dp[i] = min(dp[i], 1+dp[i-coin])", example: "Input: coins=[1,5,6,9], amount=11 → Output: 2 (5+6)", tag: "Medium" },
          { id: 197, title: "Coin Change II (Count Ways)", hint: "dp[i] += dp[i-coin] for each coin. Note: outer loop on coins to avoid counting permutations", example: "Input: coins=[1,2,5], amount=5 → Output: 4 ways", tag: "Medium" },
          { id: 198, title: "Partition Equal Subset Sum", hint: "Can we pick subset summing to totalSum/2? 0/1 Knapsack boolean variant", example: "Input: [1,5,11,5] → true (subsets [1,5,5] and [11])", tag: "Medium" },
          { id: 199, title: "Subset Sum Count", hint: "Count subsets with given sum. dp[i][s] = dp[i-1][s] + dp[i-1][s-arr[i]]", example: "Input: [1,2,3,3], sum=6 → Output: 3", tag: "Medium" },
          { id: 200, title: "Minimum Subset Sum Difference", hint: "Find all reachable sums (0/1 knapsack). Min diff = min(|totalSum - 2*s|) for reachable s", example: "Input: [1,6,11,5] → Output: 1", tag: "Hard" },
        ]
      },
      {
        name: "Advanced DP",
        problems: [
          { id: 201, title: "Matrix Chain Multiplication", hint: "dp[i][j] = min cost to multiply matrices i to j. Try all split points k", example: "Input: dimensions [10,30,5,60] → Output: 27000", tag: "Hard" },
          { id: 202, title: "Burst Balloons", hint: "Think backwards: which balloon is burst LAST in range [i,j]. dp[i][j] = max coins", example: "Input: [3,1,5,8] → Output: 167", tag: "Hard" },
          { id: 203, title: "Longest Increasing Subsequence", hint: "dp[i] = max LIS ending at i. For each j<i, if arr[j]<arr[i]: dp[i]=max(dp[i], dp[j]+1)", example: "Input: [10,9,2,5,3,7,101,18] → Output: 4", tag: "Medium" },
          { id: 204, title: "LIS (O(n log n))", hint: "Maintain 'tails' array. Binary search for position to replace. tails.size() = LIS length", example: "Same as above but O(n log n)", tag: "Hard" },
          { id: 205, title: "Egg Drop Problem", hint: "dp[e][f] = max floors testable with e eggs and f trials. OR binary search on trials", example: "Input: n=2 eggs, k=10 floors → Output: 4 trials", tag: "Hard" },
          { id: 206, title: "Palindrome Partitioning II (Min Cuts)", hint: "dp[i] = min cuts for s[0..i]. If s[j..i] is palindrome: dp[i] = min(dp[i], dp[j-1]+1)", example: "Input: 'aab' → Output: 1 ('aa'+'b')", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 13,
    title: "Heaps",
    color: "#a8dadc",
    topics: [
      {
        name: "Heap Problems",
        problems: [
          { id: 207, title: "Kth Largest Element", hint: "Min-heap of size k. If new element > heap.top(), pop and push new. Top = kth largest", example: "Input: [3,2,1,5,6,4], k=2 → Output: 5", tag: "Medium" },
          { id: 208, title: "Top K Frequent Elements", hint: "HashMap for frequency. Min-heap of size k by frequency", example: "Input: [1,1,1,2,2,3], k=2 → [1,2]", tag: "Medium" },
          { id: 209, title: "Merge K Sorted Arrays", hint: "Min-heap of size k. Initially push first element of each array. Pop min, push next from same array", example: "Input: [[1,4,5],[1,3,4],[2,6]] → [1,1,2,3,4,4,5,6]", tag: "Hard" },
          { id: 210, title: "Median from Data Stream", hint: "Two heaps: maxHeap for left half, minHeap for right half. Balance sizes. Median = average of tops", example: "addNum(1), addNum(2), findMedian()→1.5, addNum(3), findMedian()→2.0", tag: "Hard" },
          { id: 211, title: "Task Scheduler", hint: "Most frequent task determines min time. Idle slots = max(0, (maxFreq-1)*(n+1) + countMaxFreq) ", example: "Input: ['A','A','A','B','B','B'], n=2 → Output: 8", tag: "Medium" },
          { id: 212, title: "K Closest Points to Origin", hint: "Max-heap of size k by distance. If closer than heap top, pop and push", example: "Input: [[1,3],[-2,2]], k=1 → [[-2,2]]", tag: "Medium" },
        ]
      }
    ]
  },
  {
    step: 14,
    title: "Greedy",
    color: "#c77dff",
    topics: [
      {
        name: "Greedy Problems",
        problems: [
          { id: 213, title: "Activity Selection Problem", hint: "Sort by end time. Greedily pick activity that ends earliest and doesn't conflict", example: "Input: start=[1,3,0,5,8,5], end=[2,4,6,7,9,9] → Output: 4 activities", tag: "Medium" },
          { id: 214, title: "Fractional Knapsack", hint: "Sort by value/weight ratio. Fill greedily. Can take fraction unlike 0/1 knapsack", example: "Input: values, weights, W → max value (can take fractions)", tag: "Easy" },
          { id: 215, title: "Job Sequencing Problem", hint: "Sort by profit. For each job, find latest available slot before deadline (using DSU or linear)", example: "Input: jobs with deadline and profit → max profit sequence", tag: "Medium" },
          { id: 216, title: "Jump Game I", hint: "Track max reach. If current index > maxReach, can't proceed. Return true if maxReach >= n-1", example: "Input: [2,3,1,1,4] → true\nInput: [3,2,1,0,4] → false", tag: "Medium" },
          { id: 217, title: "Jump Game II (Min Jumps)", hint: "Track current range end and next range end. When reaching end of current range, increment jumps", example: "Input: [2,3,1,1,4] → Output: 2", tag: "Medium" },
          { id: 218, title: "Valid Parenthesis String", hint: "Track min and max possible open brackets. Prune if max < 0. Valid if min==0 at end", example: "Input: '(*)' → true\nInput: '(*))' → false", tag: "Medium" },
          { id: 219, title: "Minimum Platforms Required", hint: "Sort arrivals and departures separately. Two pointer to find max simultaneous trains", example: "Input: arr=[900,940,950], dep=[910,1200,1120] → Output: 3", tag: "Medium" },
          { id: 220, title: "Candy Distribution", hint: "Two passes: left-to-right (higher rating than left neighbor gets +1). Right-to-left similarly", example: "Input: [1,0,2] → Output: 5 (2+1+2)", tag: "Hard" },
        ]
      }
    ]
  },
  {
    step: 15,
    title: "Tries",
    color: "#80b918",
    topics: [
      {
        name: "Trie Problems",
        problems: [
          { id: 221, title: "Implement Trie (Insert, Search, StartsWith)", hint: "Each node has 26 children (for lowercase) + isEndOfWord flag. Insert: create nodes along path", example: "insert('apple'), search('apple')→true, startsWith('app')→true", tag: "Medium" },
          { id: 222, title: "Count Words with Given Prefix", hint: "At prefix end node, count all nodes with isEnd=true below it (DFS)", example: "Input: words=['apple','app','application'], prefix='app' → 3", tag: "Medium" },
          { id: 223, title: "Maximum XOR of Two Numbers", hint: "Insert numbers in binary trie. For each number, greedily take opposite bit in trie", example: "Input: [3,10,5,25,2,8] → Output: 28 (5 XOR 25)", tag: "Hard" },
          { id: 224, title: "Longest Common Prefix in Trie", hint: "Insert all strings. LCP = path from root until first branching or end of string", example: "Input: ['flower','flow','flight'] → 'fl'", tag: "Medium" },
          { id: 225, title: "Maximum XOR with Each Query", hint: "Insert first i numbers, then query maximum XOR for each element with trie", example: "Input: nums=[0,1,1,3], maximumBit=2 → [0,3,2,3]", tag: "Medium" },
        ]
      }
    ]
  },
];

const TAG_COLORS = { Easy: "#00f5d4", Medium: "#ffd166", Hard: "#ff6b6b" };

export default function DSAGuide() {
  const [completed, setCompleted] = useState({});
  const [expanded, setExpanded] = useState({ "1-0": true });
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list");

  useEffect(() => {
    const saved = localStorage.getItem("dsa_completed_v2");
    if (saved) setCompleted(JSON.parse(saved));
  }, []);

  const toggleComplete = (id) => {
    const next = { ...completed, [id]: !completed[id] };
    setCompleted(next);
    localStorage.setItem("dsa_completed_v2", JSON.stringify(next));
  };

  const totalProblems = DSA_DATA.reduce((a, s) => a + s.topics.reduce((b, t) => b + t.problems.length, 0), 0);
  const totalDone = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((totalDone / totalProblems) * 100);

  const allProblems = DSA_DATA.flatMap(s => s.topics.flatMap(t => t.problems.map(p => ({ ...p, step: s.title, color: s.color }))));
  const filtered = allProblems.filter(p => {
    if (filter !== "All" && p.tag !== filter) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#e0e0e0", fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a0a0f 100%)", borderBottom: "1px solid #222", padding: "28px 20px 20px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>
                ⚡ Striver A2Z DSA
              </div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{totalProblems} problems · Master the thinking</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {["list","overview"].map(v => (
                <button key={v} onClick={() => setView(v)} style={{ padding: "6px 14px", borderRadius: 6, border: "1px solid", fontSize: 12, cursor: "pointer", fontFamily: "inherit", background: view===v ? "#7b2ff7" : "transparent", borderColor: view===v ? "#7b2ff7" : "#333", color: view===v ? "#fff" : "#888" }}>
                  {v === "list" ? "📋 Sheet" : "🗺 Topics"}
                </button>
              ))}
            </div>
          </div>
          {/* Progress */}
          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginBottom: 6 }}>
              <span>{totalDone} / {totalProblems} solved</span>
              <span style={{ color: pct > 70 ? "#00f5d4" : pct > 30 ? "#ffd166" : "#888" }}>{pct}% complete</span>
            </div>
            <div style={{ background: "#1a1a2e", borderRadius: 4, height: 6, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #7b2ff7, #00f5d4)", borderRadius: 4, transition: "width 0.4s ease" }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}>
        {view === "overview" ? (
          // Overview grid
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
            {DSA_DATA.map(step => {
              const total = step.topics.reduce((a, t) => a + t.problems.length, 0);
              const done = step.topics.reduce((a, t) => a + t.problems.filter(p => completed[p.id]).length, 0);
              return (
                <div key={step.step} onClick={() => setView("list")} style={{ background: "#111118", border: `1px solid ${step.color}33`, borderRadius: 12, padding: "18px 16px", cursor: "pointer", transition: "all 0.2s", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = step.color}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${step.color}33`}
                >
                  <div style={{ position: "absolute", top: 0, left: 0, width: `${(done/total)*100}%`, height: 3, background: step.color, borderRadius: "12px 0 0 0" }} />
                  <div style={{ fontSize: 11, color: step.color, fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>STEP {step.step}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: "#666" }}>{done}/{total} solved</div>
                </div>
              );
            })}
          </div>
        ) : (
          <>
            {/* Filters */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
              <input
                placeholder="🔍 Search problems..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ background: "#111118", border: "1px solid #222", borderRadius: 8, padding: "8px 14px", color: "#e0e0e0", fontSize: 13, fontFamily: "inherit", flex: 1, minWidth: 200, outline: "none" }}
              />
              {["All","Easy","Medium","Hard"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 14px", borderRadius: 8, border: "1px solid", fontSize: 12, cursor: "pointer", fontFamily: "inherit", background: filter===f ? TAG_COLORS[f] || "#7b2ff7" : "transparent", borderColor: filter===f ? TAG_COLORS[f] || "#7b2ff7" : "#333", color: filter===f ? "#000" : "#888", fontWeight: filter===f ? 700 : 400 }}>
                  {f}
                </button>
              ))}
            </div>

            {/* Problem modal */}
            {selected && (
              <div style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setSelected(null)}>
                <div style={{ background: "#111118", border: "1px solid #333", borderRadius: 16, padding: 28, maxWidth: 520, width: "100%", maxHeight: "80vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 4, background: `${TAG_COLORS[selected.tag]}22`, color: TAG_COLORS[selected.tag], fontWeight: 700 }}>{selected.tag}</span>
                      <div style={{ fontSize: 18, fontWeight: 800, color: "#fff", marginTop: 8 }}>#{selected.id} {selected.title}</div>
                    </div>
                    <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#666", fontSize: 22, cursor: "pointer", lineHeight: 1 }}>×</button>
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ fontSize: 12, color: "#7b2ff7", fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>💡 THINKING APPROACH</div>
                    <div style={{ background: "#0a0a1a", borderLeft: "3px solid #7b2ff7", padding: "12px 14px", borderRadius: "0 8px 8px 0", fontSize: 14, lineHeight: 1.7, color: "#ccc" }}>{selected.hint}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "#00f5d4", fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>📌 EXAMPLE</div>
                    <pre style={{ background: "#0a0a1a", borderLeft: "3px solid #00f5d4", padding: "12px 14px", borderRadius: "0 8px 8px 0", fontSize: 13, lineHeight: 1.7, color: "#aaa", whiteSpace: "pre-wrap", margin: 0 }}>{selected.example}</pre>
                  </div>
                  <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
                    <button onClick={() => { toggleComplete(selected.id); setSelected(null); }} style={{ flex: 1, padding: "10px", borderRadius: 8, border: "none", background: completed[selected.id] ? "#333" : "#00f5d4", color: completed[selected.id] ? "#888" : "#000", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>
                      {completed[selected.id] ? "✓ Completed" : "Mark as Done ✓"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* If searching/filtering, flat list */}
            {(search || filter !== "All") ? (
              <div>
                <div style={{ fontSize: 13, color: "#666", marginBottom: 14 }}>{filtered.length} problems found</div>
                {filtered.map(p => (
                  <ProblemRow key={p.id} p={p} completed={completed} toggleComplete={toggleComplete} setSelected={setSelected} showStep />
                ))}
              </div>
            ) : (
              // Grouped by step
              DSA_DATA.map(step => (
                <div key={step.step} style={{ marginBottom: 28 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ width: 4, height: 32, borderRadius: 2, background: step.color }} />
                    <div>
                      <div style={{ fontSize: 11, color: step.color, letterSpacing: 2, fontWeight: 700 }}>STEP {step.step}</div>
                      <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>{step.title}</div>
                    </div>
                    <div style={{ marginLeft: "auto", fontSize: 12, color: "#666" }}>
                      {step.topics.reduce((a, t) => a + t.problems.filter(p => completed[p.id]).length, 0)}/
                      {step.topics.reduce((a, t) => a + t.problems.length, 0)}
                    </div>
                  </div>
                  {step.topics.map((topic, ti) => {
                    const key = `${step.step}-${ti}`;
                    const isOpen = expanded[key];
                    const topicDone = topic.problems.filter(p => completed[p.id]).length;
                    return (
                      <div key={ti} style={{ marginBottom: 10, background: "#111118", borderRadius: 10, border: "1px solid #1e1e2e", overflow: "hidden" }}>
                        <div onClick={() => setExpanded(e => ({ ...e, [key]: !e[key] }))} style={{ padding: "12px 16px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ fontWeight: 700, fontSize: 14, color: "#ccc" }}>{topic.name}</div>
                          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                            <span style={{ fontSize: 12, color: topicDone === topic.problems.length ? step.color : "#555" }}>{topicDone}/{topic.problems.length}</span>
                            <span style={{ color: "#444", fontSize: 14 }}>{isOpen ? "▾" : "▸"}</span>
                          </div>
                        </div>
                        {isOpen && (
                          <div style={{ borderTop: "1px solid #1e1e2e" }}>
                            {topic.problems.map(p => (
                              <ProblemRow key={p.id} p={{ ...p, color: step.color }} completed={completed} toggleComplete={toggleComplete} setSelected={setSelected} />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ProblemRow({ p, completed, toggleComplete, setSelected, showStep }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px", borderBottom: "1px solid #0e0e1e", background: completed[p.id] ? "#0a1a0a" : "transparent", transition: "background 0.2s" }}
      onMouseEnter={e => { if (!completed[p.id]) e.currentTarget.style.background = "#13131f"; }}
      onMouseLeave={e => { e.currentTarget.style.background = completed[p.id] ? "#0a1a0a" : "transparent"; }}
    >
      <button onClick={() => toggleComplete(p.id)} style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${completed[p.id] ? "#00f5d4" : "#333"}`, background: completed[p.id] ? "#00f5d4" : "transparent", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#000", fontWeight: 900 }}>
        {completed[p.id] ? "✓" : ""}
      </button>
      <div style={{ flex: 1, cursor: "pointer" }} onClick={() => setSelected(p)}>
        <div style={{ fontSize: 13, color: completed[p.id] ? "#666" : "#ddd", textDecoration: completed[p.id] ? "line-through" : "none" }}>
          <span style={{ color: "#444", marginRight: 6, fontSize: 11 }}>#{p.id}</span>
          {p.title}
          {showStep && <span style={{ marginLeft: 8, fontSize: 10, color: p.color, fontWeight: 700 }}>{p.step}</span>}
        </div>
      </div>
      <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: `${TAG_COLORS[p.tag]}18`, color: TAG_COLORS[p.tag], fontWeight: 700, flexShrink: 0 }}>{p.tag}</span>
      <span onClick={() => setSelected(p)} style={{ fontSize: 11, color: "#444", cursor: "pointer", flexShrink: 0 }}>hint →</span>
    </div>
  );
}