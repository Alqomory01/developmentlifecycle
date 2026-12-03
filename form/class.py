# 
# def binary_search(arr, target):
#     left, right = 0, len(arr) - 1
#     while left <= right:
#         mid = (left + right) // 2
#         if arr[mid] == target:
#             return mid
#         elif arr[mid] < target:
#             left = mid + 1
#         else:
#             right = mid - 1
#     return -1

def access_element(arr, index):
    return arr[index]

numbers = [22, 33, 44, 31, 55, 99]

my_result = access_element(numbers, 4)
print(my_result)