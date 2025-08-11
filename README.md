# React Native Haptics Benchmarks

## [@mhpdev/react-native-haptics](https://github.com/mhpdev-com/react-native-haptics)

React Native Haptics vs Expo Haptics. The following benchmark results are for 200 executions:

### Benchmarks on iOS (iPhone 14 Pro Max):

React Native Haptics Benchmarks:

```
Impact Heavy | Total: 73.09ms | Average: 0.365ms per call
Notification Success | Total: 72.95ms | Average: 0.365ms per call
Selection | Total: 69.92ms | Average: 0.350ms per call
```

Expo Haptics Benchmarks:

```
Expo Impact Heavy | Total: 155.85ms | Average: 0.779ms per call
Expo Notification Success | Total: 275.60ms | Average: 1.378ms per call
Expo Selection | Total: 120.30ms | Average: 0.602ms per call
```

#### How much faster?

- Impact Heavy: React Native Haptics is **~2.13x faster** than Expo Haptics ($0.779 / 0.365 \approx 2.13$)
- Notification Success: React Native Haptics is **~3.78x faster** than Expo Haptics ($1.378 / 0.365 \approx 3.78$)
- Selection: React Native Haptics is **~1.72x faster** than Expo Haptics ($0.602 / 0.350 \approx 1.72$)

### Benchmarks on Android (Samsung A55):

React Native Haptics Benchmarks:

```
Impact Heavy | Total: 580.48ms | Average: 2.902ms per call
Notification Success | Total: 686.64ms | Average: 3.433ms per call
Selection | Total: 607.44ms | Average: 3.037ms per call
Android Haptics | Total: 647.55ms | Average: 3.238ms per call
```

Expo Haptics Benchmarks:

```
Expo Impact Heavy | Total: 1953.27ms | Average: 9.766ms per call
Expo Notification Success | Total: 2167.40ms | Average: 10.837ms per call
Expo Selection | Total: 2247.11ms | Average: 11.236ms per call
Expo Android Haptics | Total: 375.85ms | Average: 1.879ms per call
```

#### How much faster?

- Impact Heavy: React Native Haptics is **~3.36x faster** than Expo Haptics ($9.766 / 2.902 \approx 3.36$)
- Notification Success: React Native Haptics is **~3.16x faster** than Expo Haptics ($10.837 / 3.433 \approx 3.16$)
- Selection: React Native Haptics is **~3.70x faster** than Expo Haptics ($11.236 / 3.037 \approx 3.70$)
- Android Haptics: Expo Haptics is **~1.72x faster** than its React Native Haptics counterpart ($3.238 / 1.879 \approx 1.72$)

## Full Detailed Report

This report contains the detailed statistical breakdown of performance tests comparing `react-native-haptics-feedback` and `expo-haptics`. All time values are in milliseconds (ms).

## iOS (iPhone 14 Pro Max) 📱

### React Native Haptics

| Method           | Phase      | Mean  | Median | Min   | Max   | p75   | p95   | Std Dev |
| :--------------- | :--------- | :---- | :----- | :---- | :---- | :---- | :---- | :------ |
| **Impact Heavy** | Scheduling | 0.161 | 0.157  | 0.140 | 0.262 | 0.167 | 0.191 | 0.018   |
|                  | Awaited    | 0.204 | 0.209  | 0.114 | 0.369 | 0.216 | 0.228 | 0.028   |
| **Notification** | Scheduling | 0.160 | 0.156  | 0.134 | 0.273 | 0.168 | 0.194 | 0.017   |
|                  | Awaited    | 0.204 | 0.207  | 0.047 | 0.333 | 0.217 | 0.243 | 0.030   |
| **Selection**    | Scheduling | 0.150 | 0.134  | 0.039 | 2.899 | 0.145 | 0.162 | 0.196   |
|                  | Awaited    | 0.199 | 0.202  | 0.043 | 0.290 | 0.210 | 0.237 | 0.029   |

### Expo Haptics

| Method           | Phase      | Mean  | Median | Min   | Max   | p75   | p95   | Std Dev |
| :--------------- | :--------- | :---- | :----- | :---- | :---- | :---- | :---- | :------ |
| **Impact Heavy** | Scheduling | 0.198 | 0.196  | 0.086 | 0.349 | 0.211 | 0.242 | 0.035   |
|                  | Awaited    | 0.581 | 0.604  | 0.211 | 0.750 | 0.623 | 0.668 | 0.095   |
| **Notification** | Scheduling | 0.204 | 0.201  | 0.085 | 0.326 | 0.217 | 0.245 | 0.030   |
|                  | Awaited    | 1.175 | 1.199  | 0.418 | 1.379 | 1.236 | 1.314 | 0.160   |
| **Selection**    | Scheduling | 0.172 | 0.161  | 0.079 | 2.912 | 0.186 | 0.213 | 0.199   |
|                  | Awaited    | 0.429 | 0.454  | 0.199 | 0.621 | 0.508 | 0.548 | 0.102   |

## Android (Samsung A55) 🤖

### React Native Haptics

| Method           | Phase      | Mean  | Median | Min   | Max    | p75   | p95   | Std Dev |
| :--------------- | :--------- | :---- | :----- | :---- | :----- | :---- | :---- | :------ |
| **Impact Heavy** | Scheduling | 1.503 | 1.507  | 0.434 | 4.036  | 1.925 | 2.727 | 0.686   |
|                  | Awaited    | 1.399 | 1.246  | 0.245 | 12.970 | 1.536 | 2.307 | 1.109   |
| **Notification** | Scheduling | 1.791 | 1.756  | 0.439 | 9.680  | 2.281 | 2.899 | 0.905   |
|                  | Awaited    | 1.642 | 1.556  | 0.475 | 4.490  | 1.852 | 2.844 | 0.713   |
| **Selection**    | Scheduling | 1.602 | 1.643  | 0.391 | 3.481  | 1.939 | 2.650 | 0.646   |
|                  | Awaited    | 1.435 | 1.346  | 0.407 | 4.235  | 1.726 | 2.529 | 0.603   |
| **Android**      | Scheduling | 1.666 | 1.692  | 0.492 | 5.225  | 2.063 | 2.691 | 0.706   |
|                  | Awaited    | 1.572 | 1.510  | 0.289 | 4.500  | 1.834 | 2.754 | 0.630   |

### Expo Haptics

| Method           | Phase      | Mean  | Median | Min   | Max    | p75    | p95    | Std Dev |
| :--------------- | :--------- | :---- | :----- | :---- | :----- | :----- | :----- | :------ |
| **Impact Heavy** | Scheduling | 2.483 | 2.560  | 0.593 | 16.600 | 3.007  | 3.730  | 1.311   |
|                  | Awaited    | 7.283 | 7.042  | 2.655 | 13.562 | 9.240  | 11.687 | 2.539   |
| **Notification** | Scheduling | 2.692 | 2.843  | 0.519 | 16.411 | 3.207  | 4.007  | 1.382   |
|                  | Awaited    | 8.145 | 8.755  | 0.914 | 14.093 | 10.522 | 12.230 | 3.164   |
| **Selection**    | Scheduling | 2.577 | 2.628  | 0.639 | 4.932  | 3.179  | 3.955  | 0.888   |
|                  | Awaited    | 8.659 | 8.613  | 3.738 | 23.799 | 10.401 | 12.924 | 2.718   |
| **Android**      | Scheduling | 1.821 | 1.732  | 0.446 | 8.436  | 2.253  | 3.075  | 0.922   |
|                  | Awaited    | 0.058 | 0.052  | 0.019 | 0.274  | 0.069  | 0.109  | 0.037   |
