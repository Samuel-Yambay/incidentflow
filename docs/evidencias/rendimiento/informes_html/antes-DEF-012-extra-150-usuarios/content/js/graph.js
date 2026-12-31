/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 9.0, "minX": 0.0, "maxY": 30006.0, "series": [{"data": [[0.0, 9.0], [0.1, 10.0], [0.2, 10.0], [0.3, 10.0], [0.4, 11.0], [0.5, 11.0], [0.6, 11.0], [0.7, 11.0], [0.8, 12.0], [0.9, 12.0], [1.0, 12.0], [1.1, 12.0], [1.2, 13.0], [1.3, 13.0], [1.4, 13.0], [1.5, 14.0], [1.6, 14.0], [1.7, 14.0], [1.8, 14.0], [1.9, 14.0], [2.0, 15.0], [2.1, 15.0], [2.2, 15.0], [2.3, 15.0], [2.4, 16.0], [2.5, 16.0], [2.6, 16.0], [2.7, 16.0], [2.8, 17.0], [2.9, 17.0], [3.0, 18.0], [3.1, 18.0], [3.2, 18.0], [3.3, 18.0], [3.4, 19.0], [3.5, 20.0], [3.6, 20.0], [3.7, 21.0], [3.8, 21.0], [3.9, 22.0], [4.0, 22.0], [4.1, 23.0], [4.2, 24.0], [4.3, 24.0], [4.4, 25.0], [4.5, 26.0], [4.6, 27.0], [4.7, 27.0], [4.8, 29.0], [4.9, 30.0], [5.0, 32.0], [5.1, 33.0], [5.2, 34.0], [5.3, 35.0], [5.4, 36.0], [5.5, 36.0], [5.6, 38.0], [5.7, 38.0], [5.8, 39.0], [5.9, 41.0], [6.0, 43.0], [6.1, 44.0], [6.2, 46.0], [6.3, 47.0], [6.4, 49.0], [6.5, 52.0], [6.6, 55.0], [6.7, 56.0], [6.8, 57.0], [6.9, 59.0], [7.0, 60.0], [7.1, 62.0], [7.2, 64.0], [7.3, 67.0], [7.4, 68.0], [7.5, 71.0], [7.6, 71.0], [7.7, 73.0], [7.8, 74.0], [7.9, 75.0], [8.0, 77.0], [8.1, 79.0], [8.2, 80.0], [8.3, 81.0], [8.4, 81.0], [8.5, 84.0], [8.6, 85.0], [8.7, 86.0], [8.8, 88.0], [8.9, 89.0], [9.0, 91.0], [9.1, 91.0], [9.2, 92.0], [9.3, 94.0], [9.4, 96.0], [9.5, 97.0], [9.6, 98.0], [9.7, 100.0], [9.8, 101.0], [9.9, 102.0], [10.0, 103.0], [10.1, 105.0], [10.2, 106.0], [10.3, 108.0], [10.4, 109.0], [10.5, 110.0], [10.6, 110.0], [10.7, 112.0], [10.8, 113.0], [10.9, 115.0], [11.0, 118.0], [11.1, 121.0], [11.2, 122.0], [11.3, 126.0], [11.4, 127.0], [11.5, 128.0], [11.6, 129.0], [11.7, 130.0], [11.8, 131.0], [11.9, 133.0], [12.0, 134.0], [12.1, 135.0], [12.2, 136.0], [12.3, 138.0], [12.4, 140.0], [12.5, 141.0], [12.6, 143.0], [12.7, 144.0], [12.8, 145.0], [12.9, 147.0], [13.0, 148.0], [13.1, 149.0], [13.2, 150.0], [13.3, 151.0], [13.4, 152.0], [13.5, 154.0], [13.6, 155.0], [13.7, 156.0], [13.8, 157.0], [13.9, 157.0], [14.0, 158.0], [14.1, 160.0], [14.2, 161.0], [14.3, 161.0], [14.4, 163.0], [14.5, 163.0], [14.6, 165.0], [14.7, 166.0], [14.8, 167.0], [14.9, 168.0], [15.0, 168.0], [15.1, 169.0], [15.2, 169.0], [15.3, 170.0], [15.4, 172.0], [15.5, 173.0], [15.6, 174.0], [15.7, 175.0], [15.8, 176.0], [15.9, 176.0], [16.0, 177.0], [16.1, 179.0], [16.2, 180.0], [16.3, 181.0], [16.4, 182.0], [16.5, 183.0], [16.6, 184.0], [16.7, 185.0], [16.8, 185.0], [16.9, 187.0], [17.0, 188.0], [17.1, 189.0], [17.2, 189.0], [17.3, 191.0], [17.4, 191.0], [17.5, 191.0], [17.6, 192.0], [17.7, 193.0], [17.8, 194.0], [17.9, 195.0], [18.0, 195.0], [18.1, 196.0], [18.2, 197.0], [18.3, 197.0], [18.4, 198.0], [18.5, 199.0], [18.6, 200.0], [18.7, 201.0], [18.8, 201.0], [18.9, 202.0], [19.0, 203.0], [19.1, 204.0], [19.2, 204.0], [19.3, 205.0], [19.4, 206.0], [19.5, 207.0], [19.6, 208.0], [19.7, 209.0], [19.8, 210.0], [19.9, 210.0], [20.0, 211.0], [20.1, 212.0], [20.2, 213.0], [20.3, 214.0], [20.4, 215.0], [20.5, 216.0], [20.6, 216.0], [20.7, 217.0], [20.8, 217.0], [20.9, 217.0], [21.0, 218.0], [21.1, 218.0], [21.2, 219.0], [21.3, 219.0], [21.4, 220.0], [21.5, 221.0], [21.6, 222.0], [21.7, 222.0], [21.8, 222.0], [21.9, 223.0], [22.0, 223.0], [22.1, 224.0], [22.2, 224.0], [22.3, 224.0], [22.4, 225.0], [22.5, 225.0], [22.6, 226.0], [22.7, 227.0], [22.8, 228.0], [22.9, 228.0], [23.0, 228.0], [23.1, 229.0], [23.2, 230.0], [23.3, 230.0], [23.4, 231.0], [23.5, 231.0], [23.6, 232.0], [23.7, 233.0], [23.8, 234.0], [23.9, 235.0], [24.0, 235.0], [24.1, 236.0], [24.2, 236.0], [24.3, 237.0], [24.4, 237.0], [24.5, 238.0], [24.6, 238.0], [24.7, 239.0], [24.8, 239.0], [24.9, 240.0], [25.0, 240.0], [25.1, 241.0], [25.2, 241.0], [25.3, 241.0], [25.4, 242.0], [25.5, 243.0], [25.6, 244.0], [25.7, 244.0], [25.8, 244.0], [25.9, 245.0], [26.0, 246.0], [26.1, 246.0], [26.2, 246.0], [26.3, 247.0], [26.4, 247.0], [26.5, 248.0], [26.6, 249.0], [26.7, 249.0], [26.8, 250.0], [26.9, 250.0], [27.0, 251.0], [27.1, 251.0], [27.2, 252.0], [27.3, 253.0], [27.4, 253.0], [27.5, 254.0], [27.6, 254.0], [27.7, 255.0], [27.8, 255.0], [27.9, 256.0], [28.0, 256.0], [28.1, 256.0], [28.2, 256.0], [28.3, 257.0], [28.4, 258.0], [28.5, 258.0], [28.6, 259.0], [28.7, 259.0], [28.8, 259.0], [28.9, 260.0], [29.0, 260.0], [29.1, 260.0], [29.2, 261.0], [29.3, 261.0], [29.4, 262.0], [29.5, 263.0], [29.6, 263.0], [29.7, 263.0], [29.8, 264.0], [29.9, 265.0], [30.0, 265.0], [30.1, 265.0], [30.2, 266.0], [30.3, 266.0], [30.4, 267.0], [30.5, 267.0], [30.6, 267.0], [30.7, 268.0], [30.8, 268.0], [30.9, 269.0], [31.0, 269.0], [31.1, 270.0], [31.2, 270.0], [31.3, 271.0], [31.4, 272.0], [31.5, 272.0], [31.6, 272.0], [31.7, 273.0], [31.8, 274.0], [31.9, 274.0], [32.0, 275.0], [32.1, 275.0], [32.2, 275.0], [32.3, 276.0], [32.4, 277.0], [32.5, 277.0], [32.6, 278.0], [32.7, 278.0], [32.8, 278.0], [32.9, 279.0], [33.0, 279.0], [33.1, 280.0], [33.2, 280.0], [33.3, 280.0], [33.4, 281.0], [33.5, 283.0], [33.6, 284.0], [33.7, 284.0], [33.8, 285.0], [33.9, 285.0], [34.0, 286.0], [34.1, 286.0], [34.2, 287.0], [34.3, 287.0], [34.4, 288.0], [34.5, 288.0], [34.6, 289.0], [34.7, 289.0], [34.8, 289.0], [34.9, 290.0], [35.0, 290.0], [35.1, 290.0], [35.2, 291.0], [35.3, 292.0], [35.4, 292.0], [35.5, 292.0], [35.6, 293.0], [35.7, 293.0], [35.8, 293.0], [35.9, 293.0], [36.0, 294.0], [36.1, 294.0], [36.2, 295.0], [36.3, 295.0], [36.4, 296.0], [36.5, 296.0], [36.6, 297.0], [36.7, 297.0], [36.8, 298.0], [36.9, 298.0], [37.0, 298.0], [37.1, 299.0], [37.2, 299.0], [37.3, 300.0], [37.4, 300.0], [37.5, 301.0], [37.6, 301.0], [37.7, 302.0], [37.8, 302.0], [37.9, 303.0], [38.0, 303.0], [38.1, 304.0], [38.2, 304.0], [38.3, 304.0], [38.4, 304.0], [38.5, 304.0], [38.6, 305.0], [38.7, 305.0], [38.8, 306.0], [38.9, 307.0], [39.0, 307.0], [39.1, 307.0], [39.2, 308.0], [39.3, 308.0], [39.4, 309.0], [39.5, 310.0], [39.6, 310.0], [39.7, 311.0], [39.8, 311.0], [39.9, 312.0], [40.0, 312.0], [40.1, 312.0], [40.2, 313.0], [40.3, 314.0], [40.4, 314.0], [40.5, 315.0], [40.6, 315.0], [40.7, 316.0], [40.8, 316.0], [40.9, 317.0], [41.0, 317.0], [41.1, 318.0], [41.2, 318.0], [41.3, 319.0], [41.4, 320.0], [41.5, 320.0], [41.6, 321.0], [41.7, 321.0], [41.8, 322.0], [41.9, 322.0], [42.0, 323.0], [42.1, 323.0], [42.2, 324.0], [42.3, 324.0], [42.4, 325.0], [42.5, 325.0], [42.6, 325.0], [42.7, 326.0], [42.8, 326.0], [42.9, 327.0], [43.0, 327.0], [43.1, 327.0], [43.2, 328.0], [43.3, 328.0], [43.4, 329.0], [43.5, 329.0], [43.6, 330.0], [43.7, 330.0], [43.8, 331.0], [43.9, 331.0], [44.0, 331.0], [44.1, 331.0], [44.2, 332.0], [44.3, 332.0], [44.4, 333.0], [44.5, 333.0], [44.6, 333.0], [44.7, 334.0], [44.8, 334.0], [44.9, 334.0], [45.0, 335.0], [45.1, 335.0], [45.2, 336.0], [45.3, 336.0], [45.4, 336.0], [45.5, 337.0], [45.6, 337.0], [45.7, 338.0], [45.8, 339.0], [45.9, 339.0], [46.0, 340.0], [46.1, 340.0], [46.2, 341.0], [46.3, 342.0], [46.4, 342.0], [46.5, 342.0], [46.6, 343.0], [46.7, 343.0], [46.8, 343.0], [46.9, 343.0], [47.0, 344.0], [47.1, 345.0], [47.2, 345.0], [47.3, 346.0], [47.4, 346.0], [47.5, 347.0], [47.6, 347.0], [47.7, 348.0], [47.8, 348.0], [47.9, 349.0], [48.0, 349.0], [48.1, 349.0], [48.2, 349.0], [48.3, 350.0], [48.4, 351.0], [48.5, 351.0], [48.6, 351.0], [48.7, 352.0], [48.8, 352.0], [48.9, 352.0], [49.0, 353.0], [49.1, 353.0], [49.2, 354.0], [49.3, 354.0], [49.4, 355.0], [49.5, 355.0], [49.6, 355.0], [49.7, 356.0], [49.8, 356.0], [49.9, 357.0], [50.0, 358.0], [50.1, 358.0], [50.2, 358.0], [50.3, 359.0], [50.4, 359.0], [50.5, 359.0], [50.6, 360.0], [50.7, 360.0], [50.8, 360.0], [50.9, 360.0], [51.0, 361.0], [51.1, 361.0], [51.2, 361.0], [51.3, 362.0], [51.4, 362.0], [51.5, 363.0], [51.6, 363.0], [51.7, 364.0], [51.8, 364.0], [51.9, 364.0], [52.0, 365.0], [52.1, 365.0], [52.2, 366.0], [52.3, 366.0], [52.4, 367.0], [52.5, 368.0], [52.6, 368.0], [52.7, 369.0], [52.8, 369.0], [52.9, 369.0], [53.0, 370.0], [53.1, 370.0], [53.2, 371.0], [53.3, 371.0], [53.4, 371.0], [53.5, 372.0], [53.6, 373.0], [53.7, 373.0], [53.8, 374.0], [53.9, 374.0], [54.0, 374.0], [54.1, 375.0], [54.2, 375.0], [54.3, 376.0], [54.4, 376.0], [54.5, 376.0], [54.6, 376.0], [54.7, 377.0], [54.8, 378.0], [54.9, 378.0], [55.0, 379.0], [55.1, 379.0], [55.2, 380.0], [55.3, 380.0], [55.4, 381.0], [55.5, 381.0], [55.6, 382.0], [55.7, 382.0], [55.8, 382.0], [55.9, 382.0], [56.0, 383.0], [56.1, 384.0], [56.2, 384.0], [56.3, 384.0], [56.4, 385.0], [56.5, 385.0], [56.6, 386.0], [56.7, 386.0], [56.8, 387.0], [56.9, 387.0], [57.0, 388.0], [57.1, 388.0], [57.2, 388.0], [57.3, 389.0], [57.4, 389.0], [57.5, 390.0], [57.6, 390.0], [57.7, 391.0], [57.8, 391.0], [57.9, 391.0], [58.0, 392.0], [58.1, 392.0], [58.2, 392.0], [58.3, 393.0], [58.4, 393.0], [58.5, 394.0], [58.6, 395.0], [58.7, 395.0], [58.8, 395.0], [58.9, 396.0], [59.0, 396.0], [59.1, 397.0], [59.2, 397.0], [59.3, 398.0], [59.4, 398.0], [59.5, 398.0], [59.6, 399.0], [59.7, 399.0], [59.8, 400.0], [59.9, 400.0], [60.0, 401.0], [60.1, 401.0], [60.2, 402.0], [60.3, 403.0], [60.4, 403.0], [60.5, 404.0], [60.6, 404.0], [60.7, 405.0], [60.8, 405.0], [60.9, 406.0], [61.0, 406.0], [61.1, 407.0], [61.2, 408.0], [61.3, 408.0], [61.4, 408.0], [61.5, 409.0], [61.6, 410.0], [61.7, 411.0], [61.8, 412.0], [61.9, 412.0], [62.0, 413.0], [62.1, 413.0], [62.2, 414.0], [62.3, 415.0], [62.4, 415.0], [62.5, 416.0], [62.6, 416.0], [62.7, 416.0], [62.8, 417.0], [62.9, 417.0], [63.0, 418.0], [63.1, 418.0], [63.2, 419.0], [63.3, 419.0], [63.4, 420.0], [63.5, 421.0], [63.6, 421.0], [63.7, 422.0], [63.8, 422.0], [63.9, 423.0], [64.0, 424.0], [64.1, 425.0], [64.2, 425.0], [64.3, 425.0], [64.4, 426.0], [64.5, 426.0], [64.6, 427.0], [64.7, 428.0], [64.8, 428.0], [64.9, 429.0], [65.0, 429.0], [65.1, 430.0], [65.2, 431.0], [65.3, 431.0], [65.4, 432.0], [65.5, 432.0], [65.6, 433.0], [65.7, 433.0], [65.8, 434.0], [65.9, 434.0], [66.0, 435.0], [66.1, 436.0], [66.2, 436.0], [66.3, 437.0], [66.4, 438.0], [66.5, 438.0], [66.6, 439.0], [66.7, 440.0], [66.8, 440.0], [66.9, 441.0], [67.0, 441.0], [67.1, 442.0], [67.2, 443.0], [67.3, 444.0], [67.4, 445.0], [67.5, 445.0], [67.6, 445.0], [67.7, 446.0], [67.8, 447.0], [67.9, 448.0], [68.0, 449.0], [68.1, 449.0], [68.2, 450.0], [68.3, 451.0], [68.4, 451.0], [68.5, 452.0], [68.6, 452.0], [68.7, 453.0], [68.8, 453.0], [68.9, 454.0], [69.0, 455.0], [69.1, 456.0], [69.2, 457.0], [69.3, 458.0], [69.4, 459.0], [69.5, 460.0], [69.6, 461.0], [69.7, 461.0], [69.8, 462.0], [69.9, 463.0], [70.0, 463.0], [70.1, 464.0], [70.2, 465.0], [70.3, 466.0], [70.4, 466.0], [70.5, 467.0], [70.6, 469.0], [70.7, 469.0], [70.8, 469.0], [70.9, 470.0], [71.0, 471.0], [71.1, 471.0], [71.2, 472.0], [71.3, 474.0], [71.4, 475.0], [71.5, 476.0], [71.6, 476.0], [71.7, 478.0], [71.8, 479.0], [71.9, 479.0], [72.0, 482.0], [72.1, 482.0], [72.2, 482.0], [72.3, 483.0], [72.4, 484.0], [72.5, 485.0], [72.6, 487.0], [72.7, 487.0], [72.8, 489.0], [72.9, 489.0], [73.0, 491.0], [73.1, 492.0], [73.2, 494.0], [73.3, 495.0], [73.4, 495.0], [73.5, 496.0], [73.6, 496.0], [73.7, 497.0], [73.8, 498.0], [73.9, 499.0], [74.0, 500.0], [74.1, 501.0], [74.2, 503.0], [74.3, 504.0], [74.4, 505.0], [74.5, 507.0], [74.6, 507.0], [74.7, 508.0], [74.8, 508.0], [74.9, 509.0], [75.0, 510.0], [75.1, 511.0], [75.2, 512.0], [75.3, 513.0], [75.4, 515.0], [75.5, 516.0], [75.6, 517.0], [75.7, 518.0], [75.8, 519.0], [75.9, 519.0], [76.0, 520.0], [76.1, 521.0], [76.2, 523.0], [76.3, 523.0], [76.4, 524.0], [76.5, 525.0], [76.6, 527.0], [76.7, 528.0], [76.8, 529.0], [76.9, 530.0], [77.0, 531.0], [77.1, 533.0], [77.2, 533.0], [77.3, 534.0], [77.4, 536.0], [77.5, 537.0], [77.6, 539.0], [77.7, 541.0], [77.8, 541.0], [77.9, 542.0], [78.0, 543.0], [78.1, 543.0], [78.2, 544.0], [78.3, 545.0], [78.4, 546.0], [78.5, 547.0], [78.6, 547.0], [78.7, 548.0], [78.8, 550.0], [78.9, 551.0], [79.0, 553.0], [79.1, 555.0], [79.2, 556.0], [79.3, 558.0], [79.4, 558.0], [79.5, 559.0], [79.6, 561.0], [79.7, 562.0], [79.8, 563.0], [79.9, 564.0], [80.0, 565.0], [80.1, 566.0], [80.2, 569.0], [80.3, 570.0], [80.4, 573.0], [80.5, 574.0], [80.6, 575.0], [80.7, 577.0], [80.8, 578.0], [80.9, 580.0], [81.0, 581.0], [81.1, 584.0], [81.2, 586.0], [81.3, 587.0], [81.4, 588.0], [81.5, 589.0], [81.6, 589.0], [81.7, 591.0], [81.8, 592.0], [81.9, 593.0], [82.0, 595.0], [82.1, 597.0], [82.2, 599.0], [82.3, 599.0], [82.4, 601.0], [82.5, 601.0], [82.6, 603.0], [82.7, 606.0], [82.8, 608.0], [82.9, 610.0], [83.0, 612.0], [83.1, 612.0], [83.2, 615.0], [83.3, 617.0], [83.4, 618.0], [83.5, 620.0], [83.6, 622.0], [83.7, 624.0], [83.8, 626.0], [83.9, 628.0], [84.0, 630.0], [84.1, 630.0], [84.2, 631.0], [84.3, 634.0], [84.4, 635.0], [84.5, 638.0], [84.6, 639.0], [84.7, 643.0], [84.8, 646.0], [84.9, 647.0], [85.0, 650.0], [85.1, 651.0], [85.2, 656.0], [85.3, 658.0], [85.4, 662.0], [85.5, 665.0], [85.6, 670.0], [85.7, 674.0], [85.8, 678.0], [85.9, 682.0], [86.0, 685.0], [86.1, 687.0], [86.2, 693.0], [86.3, 694.0], [86.4, 700.0], [86.5, 705.0], [86.6, 711.0], [86.7, 715.0], [86.8, 720.0], [86.9, 723.0], [87.0, 728.0], [87.1, 743.0], [87.2, 755.0], [87.3, 762.0], [87.4, 776.0], [87.5, 787.0], [87.6, 805.0], [87.7, 820.0], [87.8, 855.0], [87.9, 892.0], [88.0, 925.0], [88.1, 946.0], [88.2, 1008.0], [88.3, 1172.0], [88.4, 1239.0], [88.5, 1289.0], [88.6, 1332.0], [88.7, 1342.0], [88.8, 1373.0], [88.9, 1387.0], [89.0, 1494.0], [89.1, 29999.0], [89.2, 29999.0], [89.3, 29999.0], [89.4, 29999.0], [89.5, 29999.0], [89.6, 30000.0], [89.7, 30000.0], [89.8, 30000.0], [89.9, 30000.0], [90.0, 30000.0], [90.1, 30000.0], [90.2, 30000.0], [90.3, 30000.0], [90.4, 30000.0], [90.5, 30000.0], [90.6, 30000.0], [90.7, 30000.0], [90.8, 30001.0], [90.9, 30001.0], [91.0, 30001.0], [91.1, 30001.0], [91.2, 30001.0], [91.3, 30001.0], [91.4, 30001.0], [91.5, 30001.0], [91.6, 30001.0], [91.7, 30001.0], [91.8, 30001.0], [91.9, 30001.0], [92.0, 30001.0], [92.1, 30001.0], [92.2, 30001.0], [92.3, 30001.0], [92.4, 30001.0], [92.5, 30001.0], [92.6, 30001.0], [92.7, 30001.0], [92.8, 30001.0], [92.9, 30001.0], [93.0, 30001.0], [93.1, 30001.0], [93.2, 30001.0], [93.3, 30001.0], [93.4, 30001.0], [93.5, 30001.0], [93.6, 30001.0], [93.7, 30001.0], [93.8, 30001.0], [93.9, 30001.0], [94.0, 30001.0], [94.1, 30001.0], [94.2, 30001.0], [94.3, 30001.0], [94.4, 30002.0], [94.5, 30002.0], [94.6, 30002.0], [94.7, 30002.0], [94.8, 30002.0], [94.9, 30002.0], [95.0, 30002.0], [95.1, 30002.0], [95.2, 30002.0], [95.3, 30002.0], [95.4, 30002.0], [95.5, 30002.0], [95.6, 30002.0], [95.7, 30002.0], [95.8, 30002.0], [95.9, 30002.0], [96.0, 30002.0], [96.1, 30002.0], [96.2, 30002.0], [96.3, 30002.0], [96.4, 30002.0], [96.5, 30002.0], [96.6, 30002.0], [96.7, 30002.0], [96.8, 30002.0], [96.9, 30002.0], [97.0, 30002.0], [97.1, 30002.0], [97.2, 30002.0], [97.3, 30002.0], [97.4, 30002.0], [97.5, 30002.0], [97.6, 30002.0], [97.7, 30002.0], [97.8, 30002.0], [97.9, 30003.0], [98.0, 30003.0], [98.1, 30003.0], [98.2, 30003.0], [98.3, 30003.0], [98.4, 30003.0], [98.5, 30003.0], [98.6, 30003.0], [98.7, 30003.0], [98.8, 30003.0], [98.9, 30003.0], [99.0, 30003.0], [99.1, 30003.0], [99.2, 30003.0], [99.3, 30003.0], [99.4, 30003.0], [99.5, 30004.0], [99.6, 30004.0], [99.7, 30004.0], [99.8, 30004.0], [99.9, 30004.0], [100.0, 30006.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1236.0, "series": [{"data": [[0.0, 529.0], [600.0, 223.0], [700.0, 64.0], [200.0, 1022.0], [800.0, 21.0], [900.0, 13.0], [1000.0, 7.0], [1100.0, 1.0], [300.0, 1236.0], [1200.0, 11.0], [1300.0, 23.0], [1400.0, 4.0], [1500.0, 1.0], [100.0, 484.0], [400.0, 773.0], [30000.0, 574.0], [29900.0, 26.0], [500.0, 458.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 30000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1.500ms"], [2, "Requests having \nresponse time > 1.500ms"], [3, "Requests in error"]], "maxY": 4051.0, "series": [{"data": [[0.0, 4051.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 818.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1.500ms", "isController": false}, {"data": [[2.0, 1.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1.500ms", "isController": false}, {"data": [[3.0, 600.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 32.19607843137255, "minX": 1.798751385E12, "maxY": 150.0, "series": [{"data": [[1.7987514E12, 138.91071428571442], [1.798751485E12, 150.0], [1.79875142E12, 150.0], [1.798751445E12, 150.0], [1.79875155E12, 150.0], [1.798751415E12, 150.0], [1.79875148E12, 150.0], [1.798751435E12, 150.0], [1.79875144E12, 150.0], [1.798751395E12, 101.49999999999997], [1.798751545E12, 150.0], [1.79875141E12, 150.0], [1.79875143E12, 150.0], [1.798751515E12, 150.0], [1.79875158E12, 45.044943820224745], [1.798751455E12, 150.0], [1.79875139E12, 64.76704545454547], [1.798751575E12, 120.13114754098366], [1.798751405E12, 150.0], [1.798751425E12, 150.0], [1.79875145E12, 150.0], [1.798751385E12, 32.19607843137255]], "isOverall": false, "label": "Usuarios consultando", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875158E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 13.333333333333332, "minX": 1.0, "maxY": 30004.0, "series": [{"data": [[2.0, 30003.0], [4.0, 30000.0], [5.0, 30000.0], [6.0, 30000.0], [7.0, 30004.0], [8.0, 30003.0], [9.0, 30001.0], [10.0, 30002.0], [11.0, 30002.0], [12.0, 30001.0], [13.0, 30002.0], [14.0, 10010.666666666666], [15.0, 30003.0], [16.0, 30002.0], [17.0, 26.0], [18.0, 30003.0], [19.0, 15009.5], [20.0, 15006.0], [21.0, 10010.0], [22.0, 15008.0], [23.0, 30003.0], [24.0, 6016.0], [25.0, 30001.0], [26.0, 15005.0], [27.0, 15013.5], [28.0, 15007.5], [29.0, 10012.0], [30.0, 10007.666666666666], [31.0, 7515.0], [32.0, 10014.0], [33.0, 15006.5], [34.0, 7509.75], [35.0, 7513.0], [36.0, 15007.5], [37.0, 7512.75], [38.0, 15008.0], [39.0, 5019.666666666667], [40.0, 10008.0], [41.0, 15005.5], [42.0, 10009.333333333334], [43.0, 7513.5], [44.0, 10013.0], [45.0, 6009.0], [46.0, 5013.333333333334], [47.0, 5020.0], [48.0, 4313.714285714286], [49.0, 7512.0], [50.0, 7512.75], [51.0, 7510.75], [52.0, 15008.0], [53.0, 10010.666666666666], [54.0, 6015.0], [55.0, 5019.333333333333], [56.0, 6016.6], [57.0, 3767.5], [58.0, 5013.833333333333], [59.0, 6012.6], [60.0, 5015.333333333333], [61.0, 6009.0], [62.0, 7511.75], [63.0, 4312.0], [64.0, 15007.5], [65.0, 6019.2], [66.0, 4303.857142857143], [67.0, 7508.5], [68.0, 3763.875], [69.0, 7510.0], [70.0, 3774.5], [71.0, 3363.4444444444443], [72.0, 3761.875], [73.0, 13.333333333333332], [74.0, 10011.833333333334], [75.0, 6009.6], [76.0, 4304.428571428572], [77.0, 4308.285714285715], [78.0, 17.75], [79.0, 7510.875], [80.0, 15006.0], [81.0, 4314.285714285715], [82.0, 4339.285714285715], [83.0, 5035.5], [84.0, 7587.0], [85.0, 7633.75], [86.0, 6196.0], [87.0, 3075.181818181818], [88.0, 4643.571428571428], [89.0, 2382.5000000000005], [90.0, 4402.571428571428], [91.0, 2259.9285714285716], [92.0, 3785.375], [93.0, 5019.5], [94.0, 10012.333333333334], [95.0, 4303.285714285714], [96.0, 2540.2500000000005], [97.0, 5023.333333333334], [98.0, 16.0], [99.0, 5045.083333333333], [100.0, 3784.625], [101.0, 6075.0], [102.0, 7589.75], [103.0, 4477.142857142857], [104.0, 5238.0], [105.0, 4588.857142857143], [106.0, 4048.5], [107.0, 3085.2727272727275], [108.0, 2658.3076923076924], [109.0, 4036.625], [110.0, 2538.6923076923076], [111.0, 2488.6153846153848], [112.0, 1891.1764705882354], [113.0, 5012.666666666667], [114.0, 3356.777777777778], [115.0, 10016.0], [116.0, 4316.571428571428], [117.0, 92.0], [118.0, 10101.5], [119.0, 3507.6666666666665], [120.0, 2960.4545454545455], [121.0, 10189.333333333334], [122.0, 10259.333333333334], [123.0, 10284.333333333334], [124.0, 3202.909090909091], [125.0, 618.0], [126.0, 5132.461538461539], [127.0, 2599.7999999999997], [128.0, 2744.071428571429], [129.0, 7966.5], [130.0, 2881.769230769231], [131.0, 2474.1875], [132.0, 3856.222222222222], [133.0, 5518.833333333334], [134.0, 517.0833333333334], [135.0, 291.27777777777777], [136.0, 7553.916666666667], [137.0, 10044.333333333334], [138.0, 2387.6153846153843], [139.0, 2336.230769230769], [140.0, 3840.5], [141.0, 7622.5], [142.0, 3535.6666666666665], [143.0, 269.15384615384625], [144.0, 4546.857142857143], [145.0, 3999.125], [146.0, 301.16666666666663], [147.0, 6909.333333333334], [148.0, 3651.5555555555557], [149.0, 3360.1], [150.0, 3283.3627237014384], [1.0, 30003.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}, {"data": [[141.13199268738597, 3594.7056672760505]], "isOverall": false, "label": "Listado de incidencias-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 150.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 400.2, "minX": 1.798751385E12, "maxY": 802469.0, "series": [{"data": [[1.7987514E12, 642797.2], [1.798751485E12, 33067.4], [1.79875142E12, 785047.2], [1.798751445E12, 787444.8], [1.79875155E12, 16237.6], [1.798751415E12, 734817.6], [1.79875148E12, 13769.0], [1.798751435E12, 792393.0], [1.79875144E12, 755823.4], [1.798751395E12, 498239.8], [1.798751545E12, 50624.4], [1.79875141E12, 802469.0], [1.79875143E12, 772465.4], [1.798751515E12, 63047.6], [1.79875158E12, 28593.8], [1.798751455E12, 89787.6], [1.79875139E12, 344674.0], [1.798751575E12, 26348.2], [1.798751405E12, 782463.0], [1.798751425E12, 785110.8], [1.79875145E12, 702923.6], [1.798751385E12, 95391.8]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7987514E12, 27007.6], [1.798751485E12, 5791.0], [1.79875142E12, 32877.6], [1.798751445E12, 32854.0], [1.79875155E12, 647.2], [1.798751415E12, 30452.2], [1.79875148E12, 400.2], [1.798751435E12, 32859.4], [1.79875144E12, 31606.2], [1.798751395E12, 20886.4], [1.798751545E12, 2164.6], [1.79875141E12, 33615.4], [1.79875143E12, 32145.0], [1.798751515E12, 3449.4], [1.79875158E12, 3537.8], [1.798751455E12, 3924.0], [1.79875139E12, 14141.4], [1.798751575E12, 1287.4], [1.798751405E12, 32625.8], [1.798751425E12, 32877.4], [1.79875145E12, 29442.2], [1.798751385E12, 4101.4]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875158E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 16.627450980392155, "minX": 1.798751385E12, "maxY": 30001.950819672125, "series": [{"data": [[1.7987514E12, 417.8511904761905], [1.798751485E12, 30000.999999999996], [1.79875142E12, 277.10024449877716], [1.798751445E12, 356.1809290953549], [1.79875155E12, 30001.833333333332], [1.798751415E12, 504.2506596306069], [1.79875148E12, 30001.482758620692], [1.798751435E12, 344.0146699266505], [1.79875144E12, 421.1526717557253], [1.798751395E12, 176.91538461538445], [1.798751545E12, 30001.87719298246], [1.79875141E12, 265.09090909090924], [1.79875143E12, 358.18249999999995], [1.798751515E12, 30001.746666666673], [1.79875158E12, 30001.314606741566], [1.798751455E12, 1262.6530612244899], [1.79875139E12, 21.204545454545457], [1.798751575E12, 30001.950819672125], [1.798751405E12, 319.8004926108375], [1.798751425E12, 425.02689486552583], [1.79875145E12, 259.99453551912546], [1.798751385E12, 16.627450980392155]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875158E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 16.549019607843128, "minX": 1.798751385E12, "maxY": 17851.50413223141, "series": [{"data": [[1.7987514E12, 417.77380952380923], [1.798751485E12, 17851.50413223141], [1.79875142E12, 277.06845965770157], [1.798751445E12, 356.14914425427895], [1.79875155E12, 6666.888888888888], [1.798751415E12, 504.2110817941951], [1.79875148E12, 5172.517241379311], [1.798751435E12, 343.9804400977994], [1.79875144E12, 421.1221374045806], [1.798751395E12, 176.80769230769243], [1.798751545E12, 7105.561403508772], [1.79875141E12, 265.04066985645915], [1.79875143E12, 358.1424999999997], [1.798751515E12, 8600.266666666661], [1.79875158E12, 14831.483146067418], [1.798751455E12, 1262.6122448979593], [1.79875139E12, 21.13068181818181], [1.798751575E12, 7868.950819672131], [1.798751405E12, 319.7142857142859], [1.798751425E12, 424.9853300733496], [1.79875145E12, 259.9344262295085], [1.798751385E12, 16.549019607843128]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875158E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.798751385E12, "maxY": 0.9662921348314606, "series": [{"data": [[1.7987514E12, 0.0], [1.798751485E12, 0.21487603305785125], [1.79875142E12, 0.0], [1.798751445E12, 0.12224938875305623], [1.79875155E12, 0.6944444444444444], [1.798751415E12, 0.0], [1.79875148E12, 0.3103448275862069], [1.798751435E12, 0.0], [1.79875144E12, 0.0], [1.798751395E12, 0.0], [1.798751545E12, 0.8596491228070176], [1.79875141E12, 0.0], [1.79875143E12, 0.0], [1.798751515E12, 0.6066666666666668], [1.79875158E12, 0.9662921348314606], [1.798751455E12, 0.12244897959183682], [1.79875139E12, 0.0], [1.798751575E12, 0.9344262295081966], [1.798751405E12, 0.0], [1.798751425E12, 0.0], [1.79875145E12, 0.12295081967213124], [1.798751385E12, 0.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875158E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 9.0, "minX": 1.798751385E12, "maxY": 1535.0, "series": [{"data": [[1.7987514E12, 1077.0], [1.79875142E12, 445.0], [1.798751445E12, 552.0], [1.798751415E12, 903.0], [1.798751435E12, 755.0], [1.79875144E12, 935.0], [1.798751395E12, 494.0], [1.79875141E12, 483.0], [1.79875143E12, 697.0], [1.798751455E12, 1535.0], [1.79875139E12, 77.0], [1.798751405E12, 581.0], [1.798751425E12, 1091.0], [1.79875145E12, 546.0], [1.798751385E12, 33.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7987514E12, 15.0], [1.79875142E12, 113.0], [1.798751445E12, 181.0], [1.798751415E12, 196.0], [1.798751435E12, 131.0], [1.79875144E12, 9.0], [1.798751395E12, 11.0], [1.79875141E12, 11.0], [1.79875143E12, 15.0], [1.798751455E12, 916.0], [1.79875139E12, 9.0], [1.798751405E12, 17.0], [1.798751425E12, 9.0], [1.79875145E12, 24.0], [1.798751385E12, 10.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7987514E12, 646.3], [1.79875142E12, 369.0], [1.798751445E12, 446.0], [1.798751415E12, 642.0], [1.798751435E12, 501.0], [1.79875144E12, 622.8000000000001], [1.798751395E12, 383.30000000000007], [1.79875141E12, 376.4000000000001], [1.79875143E12, 499.0], [1.798751455E12, 1403.0], [1.79875139E12, 36.30000000000001], [1.798751405E12, 473.6], [1.798751425E12, 739.0], [1.79875145E12, 407.1000000000001], [1.798751385E12, 26.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7987514E12, 874.6099999999998], [1.79875142E12, 421.0], [1.798751445E12, 534.7999999999997], [1.798751415E12, 737.7999999999994], [1.798751435E12, 626.6999999999999], [1.79875144E12, 775.6600000000001], [1.798751395E12, 482.89999999999986], [1.79875141E12, 458.29], [1.79875143E12, 580.98], [1.798751455E12, 1535.0], [1.79875139E12, 76.22999999999999], [1.798751405E12, 549.58], [1.798751425E12, 1010.6999999999999], [1.79875145E12, 489.0], [1.798751385E12, 33.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7987514E12, 438.5], [1.79875142E12, 286.0], [1.798751445E12, 364.0], [1.798751415E12, 524.0], [1.798751435E12, 342.0], [1.79875144E12, 460.0], [1.798751395E12, 157.0], [1.79875141E12, 259.0], [1.79875143E12, 371.5], [1.798751455E12, 1331.0], [1.79875139E12, 16.0], [1.798751405E12, 349.5], [1.798751425E12, 364.0], [1.79875145E12, 257.5], [1.798751385E12, 15.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7987514E12, 710.15], [1.79875142E12, 387.5], [1.798751445E12, 479.5], [1.798751415E12, 666.0], [1.798751435E12, 550.5], [1.79875144E12, 665.3], [1.798751395E12, 417.95], [1.79875141E12, 407.04999999999995], [1.79875143E12, 526.6499999999999], [1.798751455E12, 1463.5], [1.79875139E12, 48.45000000000002], [1.798751405E12, 503.65], [1.798751425E12, 794.5], [1.79875145E12, 433.65], [1.798751385E12, 27.799999999999997]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.798751455E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 15.0, "minX": 1.0, "maxY": 30002.0, "series": [{"data": [[32.0, 16.0], [39.0, 1289.0], [41.0, 18.0], [40.0, 71.5], [43.0, 15.0], [42.0, 41.0], [46.0, 253.0], [48.0, 576.0], [55.0, 44.0], [56.0, 581.0], [59.0, 632.0], [62.0, 305.0], [63.0, 449.0], [65.0, 304.5], [66.0, 499.5], [70.0, 528.0], [71.0, 268.0], [68.0, 421.0], [75.0, 258.5], [74.0, 263.5], [77.0, 365.0], [78.0, 391.0], [79.0, 330.5], [76.0, 345.5], [83.0, 440.0], [81.0, 334.0], [80.0, 230.5], [82.0, 98.0], [84.0, 544.0], [85.0, 391.5], [86.0, 448.5], [89.0, 294.0], [91.0, 208.0], [90.0, 336.0], [88.0, 391.0], [95.0, 442.0], [92.0, 483.0], [93.0, 352.0], [97.0, 338.0], [99.0, 556.0], [7.0, 15.0], [10.0, 688.0], [15.0, 15.0], [19.0, 15.0], [28.0, 108.0], [29.0, 17.0], [31.0, 16.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[33.0, 30002.0], [34.0, 30001.0], [10.0, 30002.0], [43.0, 30001.0], [47.0, 30002.0], [3.0, 30002.0], [51.0, 30002.0], [53.0, 30002.0], [61.0, 30001.0], [60.0, 30002.0], [1.0, 30001.0], [4.0, 30002.0], [16.0, 30002.0], [20.0, 30002.0], [25.0, 30001.0], [26.0, 30001.0], [29.0, 30001.0], [30.0, 30002.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 99.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 0.0, "minX": 1.0, "maxY": 30001.0, "series": [{"data": [[32.0, 16.0], [39.0, 1289.0], [41.0, 18.0], [40.0, 71.5], [43.0, 15.0], [42.0, 41.0], [46.0, 253.0], [48.0, 576.0], [55.0, 44.0], [56.0, 581.0], [59.0, 632.0], [62.0, 305.0], [63.0, 449.0], [65.0, 304.0], [66.0, 499.5], [70.0, 528.0], [71.0, 268.0], [68.0, 421.0], [75.0, 258.5], [74.0, 263.5], [77.0, 365.0], [78.0, 391.0], [79.0, 330.5], [76.0, 345.5], [83.0, 440.0], [81.0, 334.0], [80.0, 230.5], [82.0, 98.0], [84.0, 544.0], [85.0, 391.5], [86.0, 448.5], [89.0, 294.0], [91.0, 208.0], [90.0, 335.5], [88.0, 391.0], [95.0, 442.0], [92.0, 483.0], [93.0, 352.0], [97.0, 338.0], [99.0, 556.0], [7.0, 15.0], [10.0, 688.0], [15.0, 15.0], [19.0, 15.0], [28.0, 108.0], [29.0, 17.0], [31.0, 16.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[33.0, 0.0], [34.0, 30000.0], [10.0, 0.0], [43.0, 29999.0], [47.0, 0.0], [3.0, 0.0], [51.0, 0.0], [53.0, 0.0], [61.0, 0.0], [60.0, 0.0], [1.0, 30001.0], [4.0, 0.0], [16.0, 0.0], [20.0, 0.0], [25.0, 0.0], [26.0, 14999.0], [29.0, 0.0], [30.0, 0.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 99.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 7.2, "minX": 1.798751385E12, "maxY": 85.8, "series": [{"data": [[1.7987514E12, 69.4], [1.798751485E12, 30.0], [1.79875142E12, 84.2], [1.798751445E12, 81.2], [1.79875155E12, 17.8], [1.798751415E12, 73.8], [1.798751435E12, 83.2], [1.79875144E12, 76.6], [1.798751395E12, 54.2], [1.798751545E12, 12.2], [1.79875141E12, 84.6], [1.79875143E12, 82.0], [1.798751515E12, 22.8], [1.798751455E12, 24.2], [1.79875152E12, 7.2], [1.79875139E12, 35.6], [1.798751405E12, 81.6], [1.798751425E12, 77.4], [1.79875145E12, 85.8], [1.798751385E12, 10.2]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875155E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.798751385E12, "maxY": 83.6, "series": [{"data": [[1.7987514E12, 67.2], [1.79875142E12, 81.8], [1.798751445E12, 81.8], [1.798751415E12, 75.8], [1.798751435E12, 81.8], [1.79875144E12, 78.6], [1.798751395E12, 52.0], [1.79875141E12, 83.6], [1.79875143E12, 80.0], [1.798751455E12, 9.8], [1.79875139E12, 35.2], [1.798751405E12, 81.2], [1.798751425E12, 81.8], [1.79875145E12, 73.2], [1.798751385E12, 10.2]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.798751485E12, 9.8], [1.798751515E12, 21.4], [1.79875158E12, 9.0], [1.79875155E12, 5.6], [1.798751575E12, 9.0], [1.79875148E12, 4.8], [1.798751545E12, 17.4]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketTimeoutException", "isController": false}, {"data": [[1.798751485E12, 14.4], [1.798751515E12, 8.6], [1.79875158E12, 8.8], [1.79875155E12, 1.6], [1.798751575E12, 3.2], [1.79875148E12, 1.0], [1.798751545E12, 5.4]], "isOverall": false, "label": "504", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875158E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 5.8, "minX": 1.798751385E12, "maxY": 83.6, "series": [{"data": [[1.7987514E12, 67.2], [1.79875142E12, 81.8], [1.798751445E12, 81.8], [1.798751415E12, 75.8], [1.798751435E12, 81.8], [1.79875144E12, 78.6], [1.798751395E12, 52.0], [1.79875141E12, 83.6], [1.79875143E12, 80.0], [1.798751455E12, 9.8], [1.79875139E12, 35.2], [1.798751405E12, 81.2], [1.798751425E12, 81.8], [1.79875145E12, 73.2], [1.798751385E12, 10.2]], "isOverall": false, "label": "Listado de incidencias-success", "isController": false}, {"data": [[1.798751485E12, 24.2], [1.798751515E12, 30.0], [1.79875158E12, 17.8], [1.79875155E12, 7.2], [1.798751575E12, 12.2], [1.79875148E12, 5.8], [1.798751545E12, 22.8]], "isOverall": false, "label": "Listado de incidencias-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875158E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 5.8, "minX": 1.798751385E12, "maxY": 83.6, "series": [{"data": [[1.7987514E12, 67.2], [1.79875142E12, 81.8], [1.798751445E12, 81.8], [1.798751415E12, 75.8], [1.798751435E12, 81.8], [1.79875144E12, 78.6], [1.798751395E12, 52.0], [1.79875141E12, 83.6], [1.79875143E12, 80.0], [1.798751455E12, 9.8], [1.79875139E12, 35.2], [1.798751405E12, 81.2], [1.798751425E12, 81.8], [1.79875145E12, 73.2], [1.798751385E12, 10.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.798751485E12, 24.2], [1.798751515E12, 30.0], [1.79875158E12, 17.8], [1.79875155E12, 7.2], [1.798751575E12, 12.2], [1.79875148E12, 5.8], [1.798751545E12, 22.8]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875158E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

