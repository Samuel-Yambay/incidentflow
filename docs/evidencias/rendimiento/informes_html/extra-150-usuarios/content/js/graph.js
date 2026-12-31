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
        data: {"result": {"minY": 9.0, "minX": 0.0, "maxY": 1222.0, "series": [{"data": [[0.0, 9.0], [0.1, 10.0], [0.2, 10.0], [0.3, 11.0], [0.4, 11.0], [0.5, 11.0], [0.6, 11.0], [0.7, 12.0], [0.8, 12.0], [0.9, 12.0], [1.0, 12.0], [1.1, 13.0], [1.2, 13.0], [1.3, 14.0], [1.4, 14.0], [1.5, 14.0], [1.6, 15.0], [1.7, 15.0], [1.8, 15.0], [1.9, 16.0], [2.0, 16.0], [2.1, 17.0], [2.2, 17.0], [2.3, 17.0], [2.4, 18.0], [2.5, 18.0], [2.6, 19.0], [2.7, 19.0], [2.8, 20.0], [2.9, 20.0], [3.0, 22.0], [3.1, 22.0], [3.2, 23.0], [3.3, 24.0], [3.4, 24.0], [3.5, 25.0], [3.6, 25.0], [3.7, 26.0], [3.8, 27.0], [3.9, 28.0], [4.0, 29.0], [4.1, 30.0], [4.2, 31.0], [4.3, 32.0], [4.4, 33.0], [4.5, 34.0], [4.6, 36.0], [4.7, 37.0], [4.8, 39.0], [4.9, 40.0], [5.0, 42.0], [5.1, 44.0], [5.2, 45.0], [5.3, 47.0], [5.4, 49.0], [5.5, 50.0], [5.6, 51.0], [5.7, 52.0], [5.8, 54.0], [5.9, 55.0], [6.0, 57.0], [6.1, 59.0], [6.2, 60.0], [6.3, 61.0], [6.4, 62.0], [6.5, 64.0], [6.6, 65.0], [6.7, 66.0], [6.8, 67.0], [6.9, 68.0], [7.0, 70.0], [7.1, 71.0], [7.2, 72.0], [7.3, 73.0], [7.4, 74.0], [7.5, 75.0], [7.6, 76.0], [7.7, 77.0], [7.8, 79.0], [7.9, 79.0], [8.0, 81.0], [8.1, 82.0], [8.2, 83.0], [8.3, 84.0], [8.4, 85.0], [8.5, 86.0], [8.6, 87.0], [8.7, 88.0], [8.8, 89.0], [8.9, 90.0], [9.0, 91.0], [9.1, 92.0], [9.2, 93.0], [9.3, 94.0], [9.4, 95.0], [9.5, 96.0], [9.6, 96.0], [9.7, 97.0], [9.8, 98.0], [9.9, 98.0], [10.0, 99.0], [10.1, 100.0], [10.2, 101.0], [10.3, 102.0], [10.4, 102.0], [10.5, 104.0], [10.6, 104.0], [10.7, 105.0], [10.8, 106.0], [10.9, 107.0], [11.0, 108.0], [11.1, 108.0], [11.2, 109.0], [11.3, 110.0], [11.4, 110.0], [11.5, 111.0], [11.6, 112.0], [11.7, 112.0], [11.8, 113.0], [11.9, 113.0], [12.0, 114.0], [12.1, 115.0], [12.2, 116.0], [12.3, 116.0], [12.4, 117.0], [12.5, 118.0], [12.6, 119.0], [12.7, 119.0], [12.8, 120.0], [12.9, 121.0], [13.0, 121.0], [13.1, 122.0], [13.2, 123.0], [13.3, 124.0], [13.4, 125.0], [13.5, 125.0], [13.6, 126.0], [13.7, 127.0], [13.8, 128.0], [13.9, 129.0], [14.0, 129.0], [14.1, 130.0], [14.2, 131.0], [14.3, 131.0], [14.4, 132.0], [14.5, 133.0], [14.6, 133.0], [14.7, 134.0], [14.8, 134.0], [14.9, 135.0], [15.0, 136.0], [15.1, 137.0], [15.2, 138.0], [15.3, 138.0], [15.4, 139.0], [15.5, 140.0], [15.6, 141.0], [15.7, 141.0], [15.8, 142.0], [15.9, 142.0], [16.0, 143.0], [16.1, 144.0], [16.2, 145.0], [16.3, 146.0], [16.4, 146.0], [16.5, 147.0], [16.6, 147.0], [16.7, 149.0], [16.8, 149.0], [16.9, 150.0], [17.0, 150.0], [17.1, 151.0], [17.2, 152.0], [17.3, 152.0], [17.4, 153.0], [17.5, 154.0], [17.6, 155.0], [17.7, 155.0], [17.8, 156.0], [17.9, 157.0], [18.0, 157.0], [18.1, 158.0], [18.2, 159.0], [18.3, 159.0], [18.4, 160.0], [18.5, 161.0], [18.6, 161.0], [18.7, 162.0], [18.8, 162.0], [18.9, 163.0], [19.0, 164.0], [19.1, 164.0], [19.2, 165.0], [19.3, 166.0], [19.4, 166.0], [19.5, 167.0], [19.6, 168.0], [19.7, 168.0], [19.8, 169.0], [19.9, 169.0], [20.0, 170.0], [20.1, 171.0], [20.2, 171.0], [20.3, 172.0], [20.4, 173.0], [20.5, 173.0], [20.6, 174.0], [20.7, 174.0], [20.8, 175.0], [20.9, 175.0], [21.0, 176.0], [21.1, 176.0], [21.2, 177.0], [21.3, 178.0], [21.4, 179.0], [21.5, 179.0], [21.6, 180.0], [21.7, 180.0], [21.8, 181.0], [21.9, 182.0], [22.0, 182.0], [22.1, 182.0], [22.2, 183.0], [22.3, 184.0], [22.4, 184.0], [22.5, 185.0], [22.6, 186.0], [22.7, 186.0], [22.8, 187.0], [22.9, 187.0], [23.0, 188.0], [23.1, 189.0], [23.2, 189.0], [23.3, 190.0], [23.4, 190.0], [23.5, 191.0], [23.6, 191.0], [23.7, 192.0], [23.8, 192.0], [23.9, 193.0], [24.0, 193.0], [24.1, 194.0], [24.2, 194.0], [24.3, 195.0], [24.4, 195.0], [24.5, 196.0], [24.6, 197.0], [24.7, 197.0], [24.8, 197.0], [24.9, 198.0], [25.0, 199.0], [25.1, 199.0], [25.2, 200.0], [25.3, 200.0], [25.4, 200.0], [25.5, 201.0], [25.6, 201.0], [25.7, 202.0], [25.8, 202.0], [25.9, 202.0], [26.0, 203.0], [26.1, 203.0], [26.2, 204.0], [26.3, 204.0], [26.4, 205.0], [26.5, 205.0], [26.6, 206.0], [26.7, 206.0], [26.8, 207.0], [26.9, 207.0], [27.0, 208.0], [27.1, 208.0], [27.2, 208.0], [27.3, 209.0], [27.4, 209.0], [27.5, 210.0], [27.6, 210.0], [27.7, 211.0], [27.8, 211.0], [27.9, 212.0], [28.0, 212.0], [28.1, 212.0], [28.2, 213.0], [28.3, 213.0], [28.4, 213.0], [28.5, 214.0], [28.6, 214.0], [28.7, 215.0], [28.8, 216.0], [28.9, 216.0], [29.0, 216.0], [29.1, 217.0], [29.2, 217.0], [29.3, 218.0], [29.4, 218.0], [29.5, 218.0], [29.6, 219.0], [29.7, 219.0], [29.8, 220.0], [29.9, 220.0], [30.0, 221.0], [30.1, 221.0], [30.2, 221.0], [30.3, 222.0], [30.4, 222.0], [30.5, 223.0], [30.6, 223.0], [30.7, 223.0], [30.8, 224.0], [30.9, 224.0], [31.0, 225.0], [31.1, 225.0], [31.2, 226.0], [31.3, 226.0], [31.4, 226.0], [31.5, 227.0], [31.6, 227.0], [31.7, 228.0], [31.8, 228.0], [31.9, 229.0], [32.0, 229.0], [32.1, 229.0], [32.2, 230.0], [32.3, 230.0], [32.4, 231.0], [32.5, 231.0], [32.6, 231.0], [32.7, 232.0], [32.8, 232.0], [32.9, 232.0], [33.0, 233.0], [33.1, 233.0], [33.2, 234.0], [33.3, 234.0], [33.4, 235.0], [33.5, 235.0], [33.6, 235.0], [33.7, 236.0], [33.8, 236.0], [33.9, 237.0], [34.0, 237.0], [34.1, 238.0], [34.2, 238.0], [34.3, 238.0], [34.4, 239.0], [34.5, 239.0], [34.6, 239.0], [34.7, 240.0], [34.8, 240.0], [34.9, 241.0], [35.0, 241.0], [35.1, 242.0], [35.2, 242.0], [35.3, 242.0], [35.4, 243.0], [35.5, 243.0], [35.6, 243.0], [35.7, 244.0], [35.8, 244.0], [35.9, 244.0], [36.0, 245.0], [36.1, 245.0], [36.2, 246.0], [36.3, 246.0], [36.4, 247.0], [36.5, 247.0], [36.6, 247.0], [36.7, 248.0], [36.8, 248.0], [36.9, 249.0], [37.0, 249.0], [37.1, 250.0], [37.2, 250.0], [37.3, 250.0], [37.4, 251.0], [37.5, 251.0], [37.6, 252.0], [37.7, 252.0], [37.8, 252.0], [37.9, 253.0], [38.0, 253.0], [38.1, 254.0], [38.2, 255.0], [38.3, 255.0], [38.4, 256.0], [38.5, 256.0], [38.6, 257.0], [38.7, 257.0], [38.8, 258.0], [38.9, 258.0], [39.0, 259.0], [39.1, 259.0], [39.2, 260.0], [39.3, 260.0], [39.4, 261.0], [39.5, 261.0], [39.6, 262.0], [39.7, 262.0], [39.8, 263.0], [39.9, 263.0], [40.0, 264.0], [40.1, 264.0], [40.2, 265.0], [40.3, 265.0], [40.4, 266.0], [40.5, 266.0], [40.6, 266.0], [40.7, 267.0], [40.8, 267.0], [40.9, 268.0], [41.0, 268.0], [41.1, 268.0], [41.2, 269.0], [41.3, 269.0], [41.4, 270.0], [41.5, 270.0], [41.6, 271.0], [41.7, 271.0], [41.8, 271.0], [41.9, 272.0], [42.0, 272.0], [42.1, 273.0], [42.2, 273.0], [42.3, 274.0], [42.4, 274.0], [42.5, 275.0], [42.6, 275.0], [42.7, 276.0], [42.8, 276.0], [42.9, 277.0], [43.0, 277.0], [43.1, 277.0], [43.2, 278.0], [43.3, 279.0], [43.4, 279.0], [43.5, 280.0], [43.6, 280.0], [43.7, 281.0], [43.8, 281.0], [43.9, 282.0], [44.0, 282.0], [44.1, 283.0], [44.2, 283.0], [44.3, 284.0], [44.4, 284.0], [44.5, 284.0], [44.6, 285.0], [44.7, 285.0], [44.8, 285.0], [44.9, 286.0], [45.0, 286.0], [45.1, 287.0], [45.2, 287.0], [45.3, 288.0], [45.4, 288.0], [45.5, 289.0], [45.6, 289.0], [45.7, 290.0], [45.8, 290.0], [45.9, 290.0], [46.0, 291.0], [46.1, 291.0], [46.2, 292.0], [46.3, 292.0], [46.4, 293.0], [46.5, 293.0], [46.6, 294.0], [46.7, 294.0], [46.8, 295.0], [46.9, 295.0], [47.0, 295.0], [47.1, 295.0], [47.2, 296.0], [47.3, 296.0], [47.4, 297.0], [47.5, 297.0], [47.6, 298.0], [47.7, 298.0], [47.8, 298.0], [47.9, 299.0], [48.0, 299.0], [48.1, 300.0], [48.2, 300.0], [48.3, 301.0], [48.4, 301.0], [48.5, 302.0], [48.6, 302.0], [48.7, 303.0], [48.8, 303.0], [48.9, 303.0], [49.0, 304.0], [49.1, 304.0], [49.2, 304.0], [49.3, 305.0], [49.4, 305.0], [49.5, 305.0], [49.6, 306.0], [49.7, 306.0], [49.8, 307.0], [49.9, 307.0], [50.0, 308.0], [50.1, 308.0], [50.2, 308.0], [50.3, 309.0], [50.4, 309.0], [50.5, 310.0], [50.6, 310.0], [50.7, 310.0], [50.8, 311.0], [50.9, 311.0], [51.0, 312.0], [51.1, 312.0], [51.2, 313.0], [51.3, 313.0], [51.4, 314.0], [51.5, 314.0], [51.6, 315.0], [51.7, 315.0], [51.8, 316.0], [51.9, 316.0], [52.0, 317.0], [52.1, 317.0], [52.2, 318.0], [52.3, 318.0], [52.4, 319.0], [52.5, 319.0], [52.6, 320.0], [52.7, 320.0], [52.8, 320.0], [52.9, 321.0], [53.0, 321.0], [53.1, 322.0], [53.2, 322.0], [53.3, 323.0], [53.4, 323.0], [53.5, 324.0], [53.6, 324.0], [53.7, 325.0], [53.8, 325.0], [53.9, 326.0], [54.0, 326.0], [54.1, 326.0], [54.2, 327.0], [54.3, 327.0], [54.4, 328.0], [54.5, 328.0], [54.6, 329.0], [54.7, 329.0], [54.8, 329.0], [54.9, 330.0], [55.0, 330.0], [55.1, 331.0], [55.2, 331.0], [55.3, 332.0], [55.4, 332.0], [55.5, 333.0], [55.6, 333.0], [55.7, 333.0], [55.8, 334.0], [55.9, 334.0], [56.0, 335.0], [56.1, 335.0], [56.2, 335.0], [56.3, 336.0], [56.4, 336.0], [56.5, 337.0], [56.6, 337.0], [56.7, 338.0], [56.8, 338.0], [56.9, 339.0], [57.0, 339.0], [57.1, 340.0], [57.2, 340.0], [57.3, 341.0], [57.4, 342.0], [57.5, 342.0], [57.6, 343.0], [57.7, 343.0], [57.8, 344.0], [57.9, 344.0], [58.0, 345.0], [58.1, 345.0], [58.2, 345.0], [58.3, 346.0], [58.4, 346.0], [58.5, 347.0], [58.6, 347.0], [58.7, 348.0], [58.8, 348.0], [58.9, 349.0], [59.0, 349.0], [59.1, 350.0], [59.2, 350.0], [59.3, 351.0], [59.4, 351.0], [59.5, 352.0], [59.6, 352.0], [59.7, 353.0], [59.8, 353.0], [59.9, 354.0], [60.0, 355.0], [60.1, 355.0], [60.2, 356.0], [60.3, 356.0], [60.4, 357.0], [60.5, 358.0], [60.6, 358.0], [60.7, 358.0], [60.8, 359.0], [60.9, 359.0], [61.0, 360.0], [61.1, 360.0], [61.2, 361.0], [61.3, 362.0], [61.4, 362.0], [61.5, 362.0], [61.6, 363.0], [61.7, 363.0], [61.8, 364.0], [61.9, 364.0], [62.0, 365.0], [62.1, 365.0], [62.2, 366.0], [62.3, 366.0], [62.4, 367.0], [62.5, 367.0], [62.6, 368.0], [62.7, 368.0], [62.8, 369.0], [62.9, 370.0], [63.0, 370.0], [63.1, 371.0], [63.2, 371.0], [63.3, 372.0], [63.4, 372.0], [63.5, 373.0], [63.6, 373.0], [63.7, 374.0], [63.8, 374.0], [63.9, 375.0], [64.0, 376.0], [64.1, 376.0], [64.2, 376.0], [64.3, 377.0], [64.4, 377.0], [64.5, 378.0], [64.6, 379.0], [64.7, 379.0], [64.8, 380.0], [64.9, 380.0], [65.0, 381.0], [65.1, 381.0], [65.2, 382.0], [65.3, 383.0], [65.4, 383.0], [65.5, 384.0], [65.6, 384.0], [65.7, 385.0], [65.8, 385.0], [65.9, 385.0], [66.0, 386.0], [66.1, 386.0], [66.2, 387.0], [66.3, 387.0], [66.4, 388.0], [66.5, 388.0], [66.6, 389.0], [66.7, 390.0], [66.8, 390.0], [66.9, 391.0], [67.0, 392.0], [67.1, 392.0], [67.2, 393.0], [67.3, 394.0], [67.4, 394.0], [67.5, 395.0], [67.6, 395.0], [67.7, 396.0], [67.8, 396.0], [67.9, 397.0], [68.0, 397.0], [68.1, 398.0], [68.2, 399.0], [68.3, 399.0], [68.4, 400.0], [68.5, 401.0], [68.6, 401.0], [68.7, 402.0], [68.8, 402.0], [68.9, 403.0], [69.0, 403.0], [69.1, 404.0], [69.2, 405.0], [69.3, 405.0], [69.4, 406.0], [69.5, 406.0], [69.6, 407.0], [69.7, 408.0], [69.8, 409.0], [69.9, 409.0], [70.0, 410.0], [70.1, 410.0], [70.2, 411.0], [70.3, 411.0], [70.4, 412.0], [70.5, 413.0], [70.6, 413.0], [70.7, 414.0], [70.8, 415.0], [70.9, 416.0], [71.0, 417.0], [71.1, 417.0], [71.2, 418.0], [71.3, 418.0], [71.4, 419.0], [71.5, 419.0], [71.6, 420.0], [71.7, 420.0], [71.8, 421.0], [71.9, 421.0], [72.0, 422.0], [72.1, 422.0], [72.2, 423.0], [72.3, 423.0], [72.4, 424.0], [72.5, 425.0], [72.6, 425.0], [72.7, 426.0], [72.8, 427.0], [72.9, 427.0], [73.0, 428.0], [73.1, 428.0], [73.2, 429.0], [73.3, 429.0], [73.4, 430.0], [73.5, 430.0], [73.6, 431.0], [73.7, 432.0], [73.8, 433.0], [73.9, 433.0], [74.0, 434.0], [74.1, 434.0], [74.2, 435.0], [74.3, 435.0], [74.4, 436.0], [74.5, 437.0], [74.6, 437.0], [74.7, 438.0], [74.8, 438.0], [74.9, 439.0], [75.0, 439.0], [75.1, 440.0], [75.2, 441.0], [75.3, 441.0], [75.4, 442.0], [75.5, 443.0], [75.6, 444.0], [75.7, 444.0], [75.8, 445.0], [75.9, 445.0], [76.0, 446.0], [76.1, 447.0], [76.2, 448.0], [76.3, 448.0], [76.4, 449.0], [76.5, 450.0], [76.6, 450.0], [76.7, 451.0], [76.8, 452.0], [76.9, 452.0], [77.0, 453.0], [77.1, 454.0], [77.2, 454.0], [77.3, 455.0], [77.4, 455.0], [77.5, 456.0], [77.6, 457.0], [77.7, 458.0], [77.8, 458.0], [77.9, 459.0], [78.0, 460.0], [78.1, 461.0], [78.2, 461.0], [78.3, 462.0], [78.4, 463.0], [78.5, 464.0], [78.6, 465.0], [78.7, 466.0], [78.8, 466.0], [78.9, 467.0], [79.0, 468.0], [79.1, 469.0], [79.2, 470.0], [79.3, 471.0], [79.4, 472.0], [79.5, 474.0], [79.6, 475.0], [79.7, 475.0], [79.8, 476.0], [79.9, 477.0], [80.0, 478.0], [80.1, 479.0], [80.2, 480.0], [80.3, 481.0], [80.4, 482.0], [80.5, 483.0], [80.6, 484.0], [80.7, 484.0], [80.8, 486.0], [80.9, 487.0], [81.0, 487.0], [81.1, 488.0], [81.2, 489.0], [81.3, 490.0], [81.4, 492.0], [81.5, 493.0], [81.6, 495.0], [81.7, 496.0], [81.8, 497.0], [81.9, 498.0], [82.0, 499.0], [82.1, 501.0], [82.2, 502.0], [82.3, 503.0], [82.4, 504.0], [82.5, 504.0], [82.6, 505.0], [82.7, 506.0], [82.8, 508.0], [82.9, 509.0], [83.0, 510.0], [83.1, 512.0], [83.2, 513.0], [83.3, 514.0], [83.4, 515.0], [83.5, 516.0], [83.6, 517.0], [83.7, 519.0], [83.8, 520.0], [83.9, 521.0], [84.0, 522.0], [84.1, 523.0], [84.2, 523.0], [84.3, 525.0], [84.4, 527.0], [84.5, 528.0], [84.6, 530.0], [84.7, 532.0], [84.8, 534.0], [84.9, 535.0], [85.0, 536.0], [85.1, 537.0], [85.2, 539.0], [85.3, 540.0], [85.4, 542.0], [85.5, 543.0], [85.6, 545.0], [85.7, 546.0], [85.8, 547.0], [85.9, 549.0], [86.0, 550.0], [86.1, 552.0], [86.2, 553.0], [86.3, 555.0], [86.4, 556.0], [86.5, 558.0], [86.6, 560.0], [86.7, 561.0], [86.8, 563.0], [86.9, 565.0], [87.0, 566.0], [87.1, 567.0], [87.2, 570.0], [87.3, 570.0], [87.4, 572.0], [87.5, 573.0], [87.6, 575.0], [87.7, 577.0], [87.8, 579.0], [87.9, 581.0], [88.0, 583.0], [88.1, 584.0], [88.2, 586.0], [88.3, 588.0], [88.4, 591.0], [88.5, 592.0], [88.6, 594.0], [88.7, 595.0], [88.8, 597.0], [88.9, 599.0], [89.0, 602.0], [89.1, 603.0], [89.2, 605.0], [89.3, 607.0], [89.4, 609.0], [89.5, 611.0], [89.6, 613.0], [89.7, 616.0], [89.8, 617.0], [89.9, 619.0], [90.0, 621.0], [90.1, 622.0], [90.2, 624.0], [90.3, 625.0], [90.4, 627.0], [90.5, 629.0], [90.6, 630.0], [90.7, 633.0], [90.8, 635.0], [90.9, 638.0], [91.0, 640.0], [91.1, 642.0], [91.2, 644.0], [91.3, 645.0], [91.4, 647.0], [91.5, 650.0], [91.6, 652.0], [91.7, 653.0], [91.8, 655.0], [91.9, 656.0], [92.0, 658.0], [92.1, 660.0], [92.2, 662.0], [92.3, 664.0], [92.4, 665.0], [92.5, 666.0], [92.6, 668.0], [92.7, 669.0], [92.8, 671.0], [92.9, 674.0], [93.0, 676.0], [93.1, 677.0], [93.2, 679.0], [93.3, 681.0], [93.4, 683.0], [93.5, 685.0], [93.6, 687.0], [93.7, 689.0], [93.8, 691.0], [93.9, 693.0], [94.0, 694.0], [94.1, 696.0], [94.2, 698.0], [94.3, 700.0], [94.4, 703.0], [94.5, 706.0], [94.6, 708.0], [94.7, 711.0], [94.8, 714.0], [94.9, 716.0], [95.0, 718.0], [95.1, 722.0], [95.2, 724.0], [95.3, 727.0], [95.4, 730.0], [95.5, 734.0], [95.6, 737.0], [95.7, 740.0], [95.8, 743.0], [95.9, 747.0], [96.0, 749.0], [96.1, 751.0], [96.2, 755.0], [96.3, 759.0], [96.4, 764.0], [96.5, 767.0], [96.6, 772.0], [96.7, 775.0], [96.8, 781.0], [96.9, 785.0], [97.0, 790.0], [97.1, 796.0], [97.2, 804.0], [97.3, 811.0], [97.4, 815.0], [97.5, 820.0], [97.6, 828.0], [97.7, 836.0], [97.8, 841.0], [97.9, 849.0], [98.0, 855.0], [98.1, 864.0], [98.2, 873.0], [98.3, 878.0], [98.4, 884.0], [98.5, 893.0], [98.6, 900.0], [98.7, 907.0], [98.8, 914.0], [98.9, 922.0], [99.0, 928.0], [99.1, 936.0], [99.2, 954.0], [99.3, 962.0], [99.4, 984.0], [99.5, 1001.0], [99.6, 1015.0], [99.7, 1031.0], [99.8, 1069.0], [99.9, 1111.0], [100.0, 1222.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 3160.0, "series": [{"data": [[0.0, 1390.0], [600.0, 743.0], [700.0, 396.0], [200.0, 3160.0], [800.0, 200.0], [900.0, 123.0], [1000.0, 55.0], [1100.0, 15.0], [300.0, 2804.0], [1200.0, 2.0], [100.0, 2092.0], [400.0, 1897.0], [500.0, 953.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2479.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1.500ms"], [2, "Requests having \nresponse time > 1.500ms"], [3, "Requests in error"]], "maxY": 11351.0, "series": [{"data": [[0.0, 11351.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2479.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1.500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1.500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 14.0, "minX": 1.79875356E12, "maxY": 150.0, "series": [{"data": [[1.79875369E12, 150.0], [1.798753605E12, 150.0], [1.79875373E12, 150.0], [1.79875356E12, 14.0], [1.798753645E12, 150.0], [1.79875361E12, 150.0], [1.798753695E12, 150.0], [1.79875365E12, 150.0], [1.798753735E12, 150.0], [1.798753565E12, 39.06593406593405], [1.7987537E12, 150.0], [1.798753615E12, 150.0], [1.79875374E12, 109.94791666666676], [1.79875357E12, 74.06250000000001], [1.798753655E12, 150.0], [1.79875362E12, 150.0], [1.798753705E12, 150.0], [1.79875366E12, 150.0], [1.798753575E12, 111.0304054054054], [1.79875371E12, 150.0], [1.798753625E12, 150.0], [1.79875358E12, 144.53543307086608], [1.798753665E12, 150.0], [1.79875363E12, 150.0], [1.798753715E12, 150.0], [1.79875367E12, 150.0], [1.798753585E12, 150.0], [1.798753635E12, 150.0], [1.79875368E12, 150.0], [1.79875359E12, 150.0], [1.798753675E12, 150.0], [1.79875372E12, 150.0], [1.7987536E12, 150.0], [1.798753685E12, 150.0], [1.798753595E12, 150.0], [1.79875364E12, 150.0], [1.798753725E12, 150.0]], "isOverall": false, "label": "Usuarios consultando", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875374E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 10.5, "minX": 2.0, "maxY": 491.0, "series": [{"data": [[2.0, 177.5], [4.0, 179.0], [7.0, 218.66666666666666], [9.0, 244.5], [10.0, 240.0], [11.0, 225.0], [12.0, 269.0], [14.0, 125.0], [15.0, 226.0], [16.0, 12.0], [17.0, 113.25], [18.0, 213.0], [19.0, 190.0], [20.0, 76.33333333333333], [21.0, 12.0], [22.0, 135.0], [23.0, 65.0], [24.0, 53.0], [25.0, 48.0], [26.0, 35.0], [27.0, 38.333333333333336], [28.0, 47.0], [29.0, 51.333333333333336], [30.0, 34.25], [32.0, 60.5], [33.0, 24.0], [34.0, 41.4], [35.0, 33.0], [37.0, 14.666666666666666], [36.0, 88.0], [38.0, 59.333333333333336], [39.0, 14.2], [40.0, 55.0], [41.0, 31.333333333333332], [42.0, 20.0], [43.0, 23.333333333333332], [44.0, 22.333333333333332], [45.0, 15.5], [46.0, 14.333333333333334], [47.0, 29.636363636363633], [48.0, 31.5], [49.0, 28.857142857142858], [50.0, 62.0], [51.0, 14.0], [52.0, 66.66666666666667], [53.0, 48.4], [54.0, 17.0], [55.0, 77.8], [56.0, 15.6], [57.0, 84.0], [58.0, 59.5], [59.0, 54.0], [60.0, 52.0], [61.0, 54.85714285714286], [62.0, 14.2], [63.0, 61.333333333333336], [64.0, 16.999999999999996], [65.0, 98.0], [66.0, 118.5], [67.0, 68.5], [68.0, 16.75], [69.0, 30.22222222222222], [70.0, 14.0], [71.0, 20.5], [72.0, 110.91666666666666], [73.0, 59.2], [74.0, 51.5], [75.0, 73.2], [76.0, 38.44444444444444], [77.0, 18.75], [78.0, 116.25], [79.0, 19.75], [80.0, 53.36363636363636], [81.0, 14.5], [82.0, 12.714285714285714], [83.0, 16.5], [84.0, 92.83333333333333], [85.0, 42.0], [86.0, 126.5], [87.0, 46.38461538461539], [88.0, 38.45454545454545], [89.0, 54.0], [90.0, 56.77777777777778], [91.0, 33.0], [92.0, 50.2], [93.0, 50.8], [94.0, 10.5], [95.0, 52.1], [96.0, 49.49999999999999], [97.0, 39.0], [98.0, 28.666666666666664], [99.0, 21.5], [100.0, 82.0], [101.0, 18.142857142857142], [102.0, 106.22222222222223], [103.0, 88.55555555555556], [104.0, 109.42857142857143], [105.0, 137.7142857142857], [107.0, 249.0], [108.0, 368.24999999999994], [109.0, 424.1666666666667], [110.0, 491.0], [111.0, 372.59999999999997], [112.0, 365.8181818181818], [113.0, 367.45454545454544], [114.0, 295.5], [115.0, 215.5625], [116.0, 35.666666666666664], [117.0, 109.08333333333333], [118.0, 47.875], [119.0, 95.14285714285714], [120.0, 77.28571428571429], [121.0, 98.875], [122.0, 91.77777777777777], [123.0, 83.83333333333333], [124.0, 43.800000000000004], [125.0, 112.92307692307693], [126.0, 103.9], [127.0, 164.58333333333334], [128.0, 168.33333333333334], [129.0, 225.57142857142853], [130.0, 186.4375], [131.0, 117.9], [132.0, 120.39999999999999], [133.0, 111.69230769230768], [134.0, 80.90909090909092], [135.0, 55.7], [136.0, 194.00000000000003], [137.0, 170.0], [138.0, 208.0], [139.0, 218.4], [140.0, 338.88888888888886], [141.0, 251.77777777777777], [142.0, 398.06666666666666], [143.0, 330.53846153846155], [144.0, 309.375], [145.0, 416.95], [146.0, 372.0], [147.0, 434.55555555555554], [148.0, 409.7058823529412], [149.0, 249.4090909090909], [150.0, 350.63187796715806]], "isOverall": false, "label": "Listado de incidencias", "isController": false}, {"data": [[146.28966015907392, 335.72089660159287]], "isOverall": false, "label": "Listado de incidencias-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 150.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 156.4, "minX": 1.79875356E12, "maxY": 864502.8, "series": [{"data": [[1.79875369E12, 693926.0], [1.798753605E12, 649414.4], [1.79875373E12, 843921.0], [1.79875356E12, 3390.8], [1.798753645E12, 734083.2], [1.79875361E12, 821116.0], [1.798753695E12, 712943.4], [1.79875365E12, 791637.0], [1.798753735E12, 798481.6], [1.798753565E12, 174823.4], [1.7987537E12, 737336.4], [1.798753615E12, 807614.2], [1.79875374E12, 552310.6], [1.79875357E12, 405827.0], [1.798753655E12, 730647.8], [1.79875362E12, 824331.4], [1.798753705E12, 780120.4], [1.79875366E12, 826965.0], [1.798753575E12, 565886.2], [1.79875371E12, 788624.2], [1.798753625E12, 678835.4], [1.79875358E12, 733058.0], [1.798753665E12, 769161.6], [1.79875363E12, 835938.4], [1.798753715E12, 802216.2], [1.79875367E12, 864502.8], [1.798753585E12, 791045.6], [1.798753635E12, 705447.0], [1.79875368E12, 820008.2], [1.79875359E12, 819386.4], [1.798753675E12, 796037.6], [1.79875372E12, 762658.0], [1.7987536E12, 837915.6], [1.798753685E12, 811750.2], [1.798753595E12, 788939.8], [1.79875364E12, 837811.8], [1.798753725E12, 718640.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79875369E12, 28840.4], [1.798753605E12, 27076.2], [1.79875373E12, 35197.2], [1.79875356E12, 156.4], [1.798753645E12, 30785.4], [1.79875361E12, 34249.4], [1.798753695E12, 29921.6], [1.79875365E12, 32952.0], [1.798753735E12, 33507.0], [1.798753565E12, 7317.4], [1.7987537E12, 30431.6], [1.798753615E12, 33849.0], [1.79875374E12, 23169.0], [1.79875357E12, 16712.2], [1.798753655E12, 30624.6], [1.79875362E12, 34381.4], [1.798753705E12, 32889.8], [1.79875366E12, 34643.2], [1.798753575E12, 23794.0], [1.79875371E12, 33027.4], [1.798753625E12, 28382.2], [1.79875358E12, 30613.2], [1.798753665E12, 31999.2], [1.79875363E12, 34726.6], [1.798753715E12, 33122.6], [1.79875367E12, 36079.6], [1.798753585E12, 33285.0], [1.798753635E12, 29410.0], [1.79875368E12, 34346.2], [1.79875359E12, 34157.0], [1.798753675E12, 33267.0], [1.79875372E12, 32138.0], [1.7987536E12, 35034.2], [1.798753685E12, 33914.8], [1.798753595E12, 32724.6], [1.79875364E12, 35047.2], [1.798753725E12, 29827.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875374E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 14.5, "minX": 1.79875356E12, "maxY": 592.4589235127476, "series": [{"data": [[1.79875369E12, 581.0111420612809], [1.798753605E12, 570.3234421364986], [1.79875373E12, 191.31278538812765], [1.79875356E12, 14.5], [1.798753645E12, 406.934725848564], [1.79875361E12, 421.3098591549299], [1.798753695E12, 568.736559139785], [1.79875365E12, 318.4414634146343], [1.798753735E12, 287.51318944844104], [1.798753565E12, 19.01098901098901], [1.7987537E12, 451.8205804749343], [1.798753615E12, 260.118764845606], [1.79875374E12, 212.96180555555569], [1.79875357E12, 20.649038461538463], [1.798753655E12, 432.43832020997354], [1.79875362E12, 239.19392523364482], [1.798753705E12, 409.645476772616], [1.79875366E12, 294.8909512761021], [1.798753575E12, 143.11148648648648], [1.79875371E12, 260.40632603406345], [1.798753625E12, 592.4589235127476], [1.79875358E12, 265.9212598425195], [1.798753665E12, 348.4045226130652], [1.79875363E12, 292.1689814814816], [1.798753715E12, 418.2621359223302], [1.79875367E12, 197.00668151447653], [1.798753585E12, 285.2101449275365], [1.798753635E12, 449.21038251366133], [1.79875368E12, 258.4637002341922], [1.79875359E12, 219.7270588235295], [1.798753675E12, 290.1956521739131], [1.79875372E12, 273.2675], [1.7987536E12, 247.30504587155963], [1.798753685E12, 318.6658767772512], [1.798753595E12, 395.8648648648645], [1.79875364E12, 317.77064220183473], [1.798753725E12, 560.6900269541779]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875374E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 14.0, "minX": 1.79875356E12, "maxY": 592.3824362606231, "series": [{"data": [[1.79875369E12, 580.9777158774375], [1.798753605E12, 570.2700296735907], [1.79875373E12, 191.28082191780817], [1.79875356E12, 14.0], [1.798753645E12, 406.91383812010423], [1.79875361E12, 421.26995305164314], [1.798753695E12, 568.7016129032256], [1.79875365E12, 318.39756097560957], [1.798753735E12, 287.474820143885], [1.798753565E12, 18.967032967032964], [1.7987537E12, 451.7651715039579], [1.798753615E12, 260.0760095011877], [1.79875374E12, 212.92361111111103], [1.79875357E12, 20.543269230769234], [1.798753655E12, 432.41732283464563], [1.79875362E12, 239.16588785046736], [1.798753705E12, 409.6185819070903], [1.79875366E12, 294.87006960556835], [1.798753575E12, 143.0202702702702], [1.79875371E12, 260.36739659367413], [1.798753625E12, 592.3824362606231], [1.79875358E12, 265.86876640419933], [1.798753665E12, 348.3844221105526], [1.79875363E12, 292.12037037037015], [1.798753715E12, 418.2257281553398], [1.79875367E12, 196.99109131403117], [1.798753585E12, 285.1666666666663], [1.798753635E12, 449.18306010928967], [1.79875368E12, 258.45199063231854], [1.79875359E12, 219.67529411764707], [1.798753675E12, 290.1690821256039], [1.79875372E12, 273.2375], [1.7987536E12, 247.25229357798162], [1.798753685E12, 318.6469194312791], [1.798753595E12, 395.82309582309597], [1.79875364E12, 317.7408256880733], [1.798753725E12, 560.6495956873312]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875374E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79875356E12, "maxY": 0.16434540389972138, "series": [{"data": [[1.79875369E12, 0.16434540389972138], [1.798753605E12, 0.0], [1.79875373E12, 0.0], [1.79875356E12, 0.0], [1.798753645E12, 0.0], [1.79875361E12, 0.0], [1.798753695E12, 0.13172043010752685], [1.79875365E12, 0.0], [1.798753735E12, 0.0], [1.798753565E12, 0.0], [1.7987537E12, 0.11081794195250669], [1.798753615E12, 0.0], [1.79875374E12, 0.0], [1.79875357E12, 0.0], [1.798753655E12, 0.0], [1.79875362E12, 0.03271028037383177], [1.798753705E12, 0.009779951100244494], [1.79875366E12, 0.0], [1.798753575E12, 0.0], [1.79875371E12, 0.0], [1.798753625E12, 0.14730878186968846], [1.79875358E12, 0.0], [1.798753665E12, 0.0], [1.79875363E12, 0.15740740740740744], [1.798753715E12, 0.0], [1.79875367E12, 0.0], [1.798753585E12, 0.0], [1.798753635E12, 0.14207650273224048], [1.79875368E12, 0.009367681498829043], [1.79875359E12, 0.0], [1.798753675E12, 0.0], [1.79875372E12, 0.0], [1.7987536E12, 0.0], [1.798753685E12, 0.09241706161137445], [1.798753595E12, 0.0], [1.79875364E12, 0.0940366972477064], [1.798753725E12, 0.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875374E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 9.0, "minX": 1.79875356E12, "maxY": 1222.0, "series": [{"data": [[1.79875369E12, 957.0], [1.798753605E12, 1222.0], [1.79875373E12, 445.0], [1.79875356E12, 16.0], [1.798753645E12, 933.0], [1.79875361E12, 1015.0], [1.798753695E12, 1055.0], [1.79875365E12, 595.0], [1.798753735E12, 545.0], [1.798753565E12, 62.0], [1.7987537E12, 754.0], [1.798753615E12, 547.0], [1.79875374E12, 385.0], [1.79875357E12, 53.0], [1.798753655E12, 794.0], [1.79875362E12, 585.0], [1.798753705E12, 821.0], [1.79875366E12, 547.0], [1.798753575E12, 561.0], [1.79875371E12, 490.0], [1.798753625E12, 962.0], [1.79875358E12, 557.0], [1.798753665E12, 888.0], [1.79875363E12, 521.0], [1.798753715E12, 816.0], [1.79875367E12, 434.0], [1.798753585E12, 528.0], [1.798753635E12, 749.0], [1.79875368E12, 512.0], [1.79875359E12, 456.0], [1.798753675E12, 526.0], [1.79875372E12, 579.0], [1.7987536E12, 454.0], [1.798753685E12, 665.0], [1.798753595E12, 681.0], [1.79875364E12, 605.0], [1.798753725E12, 1072.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79875369E12, 239.0], [1.798753605E12, 64.0], [1.79875373E12, 10.0], [1.79875356E12, 13.0], [1.798753645E12, 12.0], [1.79875361E12, 102.0], [1.798753695E12, 229.0], [1.79875365E12, 79.0], [1.798753735E12, 25.0], [1.798753565E12, 10.0], [1.7987537E12, 199.0], [1.798753615E12, 10.0], [1.79875374E12, 13.0], [1.79875357E12, 9.0], [1.798753655E12, 70.0], [1.79875362E12, 10.0], [1.798753705E12, 13.0], [1.79875366E12, 61.0], [1.798753575E12, 9.0], [1.79875371E12, 13.0], [1.798753625E12, 243.0], [1.79875358E12, 12.0], [1.798753665E12, 25.0], [1.79875363E12, 11.0], [1.798753715E12, 165.0], [1.79875367E12, 15.0], [1.798753585E12, 10.0], [1.798753635E12, 19.0], [1.79875368E12, 12.0], [1.79875359E12, 10.0], [1.798753675E12, 14.0], [1.79875372E12, 11.0], [1.7987536E12, 12.0], [1.798753685E12, 48.0], [1.798753595E12, 25.0], [1.79875364E12, 82.0], [1.798753725E12, 114.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79875369E12, 813.0], [1.798753605E12, 1053.2], [1.79875373E12, 346.1], [1.79875356E12, 16.0], [1.798753645E12, 718.2], [1.79875361E12, 715.3], [1.798753695E12, 797.0999999999999], [1.79875365E12, 440.0], [1.798753735E12, 439.2], [1.798753565E12, 36.39999999999999], [1.7987537E12, 656.0], [1.798753615E12, 449.8], [1.79875374E12, 292.0], [1.79875357E12, 37.099999999999994], [1.798753655E12, 647.6], [1.79875362E12, 405.1], [1.798753705E12, 700.0], [1.79875366E12, 439.8], [1.798753575E12, 389.6], [1.79875371E12, 415.40000000000003], [1.798753625E12, 851.0], [1.79875358E12, 448.8], [1.798753665E12, 732.1], [1.79875363E12, 412.7], [1.798753715E12, 657.8999999999999], [1.79875367E12, 310.0], [1.798753585E12, 456.0], [1.798753635E12, 646.3], [1.79875368E12, 403.59999999999997], [1.79875359E12, 370.40000000000003], [1.798753675E12, 426.5], [1.79875372E12, 445.90000000000003], [1.7987536E12, 332.6], [1.798753685E12, 502.7], [1.798753595E12, 585.4], [1.79875364E12, 469.6], [1.798753725E12, 909.8]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79875369E12, 937.4], [1.798753605E12, 1182.72], [1.79875373E12, 409.44000000000005], [1.79875356E12, 16.0], [1.798753645E12, 866.3999999999979], [1.79875361E12, 958.73], [1.798753695E12, 1009.4299999999998], [1.79875365E12, 511.3399999999999], [1.798753735E12, 527.9399999999998], [1.798753565E12, 62.0], [1.7987537E12, 730.3999999999999], [1.798753615E12, 523.56], [1.79875374E12, 366.87000000000023], [1.79875357E12, 50.91], [1.798753655E12, 749.44], [1.79875362E12, 520.71], [1.798753705E12, 806.4999999999999], [1.79875366E12, 516.8000000000001], [1.798753575E12, 529.6899999999994], [1.79875371E12, 473.76], [1.798753625E12, 937.7599999999999], [1.79875358E12, 505.54], [1.798753665E12, 845.3999999999996], [1.79875363E12, 495.67], [1.798753715E12, 753.87], [1.79875367E12, 423.0], [1.798753585E12, 520.2500000000001], [1.798753635E12, 735.66], [1.79875368E12, 473.8799999999999], [1.79875359E12, 431.0], [1.798753675E12, 497.10000000000014], [1.79875372E12, 545.8100000000002], [1.7987536E12, 389.63], [1.798753685E12, 587.6199999999999], [1.798753595E12, 652.2800000000002], [1.79875364E12, 589.52], [1.798753725E12, 1011.0799999999997]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79875369E12, 595.0], [1.798753605E12, 519.0], [1.79875373E12, 184.0], [1.79875356E12, 14.5], [1.798753645E12, 339.0], [1.79875361E12, 401.0], [1.798753695E12, 567.5], [1.79875365E12, 317.5], [1.798753735E12, 299.0], [1.798753565E12, 16.0], [1.7987537E12, 443.0], [1.798753615E12, 287.0], [1.79875374E12, 223.0], [1.79875357E12, 17.5], [1.798753655E12, 435.0], [1.79875362E12, 244.0], [1.798753705E12, 404.0], [1.79875366E12, 295.0], [1.798753575E12, 72.5], [1.79875371E12, 253.0], [1.798753625E12, 572.0], [1.79875358E12, 232.0], [1.798753665E12, 203.0], [1.79875363E12, 297.0], [1.798753715E12, 359.5], [1.79875367E12, 193.0], [1.798753585E12, 280.5], [1.798753635E12, 463.0], [1.79875368E12, 269.0], [1.79875359E12, 223.0], [1.798753675E12, 287.0], [1.79875372E12, 319.0], [1.7987536E12, 255.0], [1.798753685E12, 306.5], [1.798753595E12, 430.0], [1.79875364E12, 311.0], [1.798753725E12, 492.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79875369E12, 869.0], [1.798753605E12, 1101.3], [1.79875373E12, 368.0999999999999], [1.79875356E12, 16.0], [1.798753645E12, 746.8], [1.79875361E12, 812.3499999999996], [1.798753695E12, 883.3499999999999], [1.79875365E12, 465.9], [1.798753735E12, 463.0], [1.798753565E12, 41.39999999999999], [1.7987537E12, 686.0], [1.798753615E12, 473.9], [1.79875374E12, 323.20000000000005], [1.79875357E12, 44.0], [1.798753655E12, 699.6999999999999], [1.79875362E12, 436.1999999999998], [1.798753705E12, 733.5], [1.79875366E12, 467.0], [1.798753575E12, 448.4999999999993], [1.79875371E12, 440.4], [1.798753625E12, 885.6], [1.79875358E12, 477.9], [1.798753665E12, 770.0999999999999], [1.79875363E12, 443.69999999999993], [1.798753715E12, 695.7499999999998], [1.79875367E12, 354.5], [1.798753585E12, 487.25], [1.798753635E12, 676.65], [1.79875368E12, 436.39999999999986], [1.79875359E12, 401.09999999999997], [1.798753675E12, 450.5], [1.79875372E12, 477.74999999999994], [1.7987536E12, 355.0], [1.798753685E12, 539.8499999999999], [1.798753595E12, 607.1999999999999], [1.79875364E12, 505.15], [1.798753725E12, 939.8]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875374E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 12.0, "minX": 2.0, "maxY": 795.0, "series": [{"data": [[2.0, 14.5], [8.0, 12.0], [14.0, 16.5], [20.0, 215.5], [23.0, 16.0], [29.0, 19.0], [32.0, 16.0], [35.0, 14.0], [45.0, 51.0], [48.0, 16.0], [49.0, 128.0], [51.0, 26.0], [52.0, 351.5], [57.0, 433.5], [58.0, 230.0], [60.0, 364.5], [63.0, 358.0], [62.0, 327.0], [67.0, 430.5], [64.0, 795.0], [65.0, 506.0], [70.0, 475.0], [68.0, 562.0], [71.0, 392.0], [69.0, 419.5], [73.0, 194.5], [75.0, 409.0], [72.0, 320.5], [74.0, 376.0], [76.0, 439.5], [77.0, 255.0], [79.0, 326.0], [78.0, 269.0], [83.0, 294.0], [82.0, 338.5], [80.0, 388.5], [81.0, 173.0], [84.0, 274.5], [87.0, 216.5], [85.0, 468.0], [86.0, 347.0], [91.0, 294.0], [90.0, 389.5], [88.0, 289.0], [89.0, 447.5], [95.0, 305.0], [93.0, 219.5], [92.0, 433.0], [94.0, 289.5], [98.0, 231.0], [97.0, 346.0], [96.0, 168.5], [99.0, 317.0], [101.0, 300.0], [100.0, 219.0], [103.0, 333.5], [102.0, 361.5], [105.0, 673.0], [106.0, 252.0], [109.0, 329.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 109.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 12.0, "minX": 2.0, "maxY": 794.5, "series": [{"data": [[2.0, 14.0], [8.0, 12.0], [14.0, 16.5], [20.0, 215.5], [23.0, 16.0], [29.0, 19.0], [32.0, 16.0], [35.0, 14.0], [45.0, 51.0], [48.0, 16.0], [49.0, 128.0], [51.0, 26.0], [52.0, 351.5], [57.0, 433.5], [58.0, 230.0], [60.0, 364.5], [63.0, 358.0], [62.0, 327.0], [67.0, 430.5], [64.0, 794.5], [65.0, 506.0], [70.0, 475.0], [68.0, 562.0], [71.0, 392.0], [69.0, 419.5], [73.0, 194.5], [75.0, 409.0], [72.0, 320.5], [74.0, 376.0], [76.0, 439.5], [77.0, 255.0], [79.0, 326.0], [78.0, 269.0], [83.0, 294.0], [82.0, 338.5], [80.0, 388.5], [81.0, 173.0], [84.0, 274.5], [87.0, 216.0], [85.0, 468.0], [86.0, 347.0], [91.0, 294.0], [90.0, 389.5], [88.0, 289.0], [89.0, 447.5], [95.0, 305.0], [93.0, 219.5], [92.0, 433.0], [94.0, 289.0], [98.0, 231.0], [97.0, 346.0], [96.0, 168.5], [99.0, 317.0], [101.0, 300.0], [100.0, 219.0], [103.0, 333.5], [102.0, 361.5], [105.0, 673.0], [106.0, 252.0], [109.0, 329.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 109.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.79875356E12, "maxY": 89.8, "series": [{"data": [[1.79875369E12, 71.8], [1.798753605E12, 76.4], [1.79875373E12, 86.2], [1.79875356E12, 0.4], [1.798753645E12, 77.0], [1.79875361E12, 74.2], [1.798753695E12, 75.4], [1.79875365E12, 85.4], [1.798753735E12, 82.8], [1.798753565E12, 18.4], [1.7987537E12, 78.2], [1.798753615E12, 84.8], [1.79875374E12, 53.4], [1.79875357E12, 42.2], [1.798753655E12, 76.2], [1.79875362E12, 87.6], [1.798753705E12, 77.4], [1.79875366E12, 83.0], [1.798753575E12, 61.8], [1.79875371E12, 83.6], [1.798753625E12, 71.6], [1.79875358E12, 76.8], [1.798753665E12, 80.8], [1.79875363E12, 84.0], [1.798753715E12, 80.2], [1.79875367E12, 89.8], [1.798753585E12, 86.0], [1.798753635E12, 77.8], [1.79875368E12, 85.6], [1.79875359E12, 84.0], [1.798753675E12, 85.4], [1.79875372E12, 84.4], [1.7987536E12, 84.4], [1.798753685E12, 82.2], [1.798753595E12, 81.4], [1.79875364E12, 82.6], [1.798753725E12, 72.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875374E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.79875356E12, "maxY": 89.8, "series": [{"data": [[1.79875369E12, 71.8], [1.798753605E12, 67.4], [1.79875373E12, 87.6], [1.79875356E12, 0.4], [1.798753645E12, 76.6], [1.79875361E12, 85.2], [1.798753695E12, 74.4], [1.79875365E12, 82.0], [1.798753735E12, 83.4], [1.798753565E12, 18.2], [1.7987537E12, 75.8], [1.798753615E12, 84.2], [1.79875374E12, 57.6], [1.79875357E12, 41.6], [1.798753655E12, 76.2], [1.79875362E12, 85.6], [1.798753705E12, 81.8], [1.79875366E12, 86.2], [1.798753575E12, 59.2], [1.79875371E12, 82.2], [1.798753625E12, 70.6], [1.79875358E12, 76.2], [1.798753665E12, 79.6], [1.79875363E12, 86.4], [1.798753715E12, 82.4], [1.79875367E12, 89.8], [1.798753585E12, 82.8], [1.798753635E12, 73.2], [1.79875368E12, 85.4], [1.79875359E12, 85.0], [1.798753675E12, 82.8], [1.79875372E12, 80.0], [1.7987536E12, 87.2], [1.798753685E12, 84.4], [1.798753595E12, 81.4], [1.79875364E12, 87.2], [1.798753725E12, 74.2]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875374E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.79875356E12, "maxY": 89.8, "series": [{"data": [[1.79875369E12, 71.8], [1.798753605E12, 67.4], [1.79875373E12, 87.6], [1.79875356E12, 0.4], [1.798753645E12, 76.6], [1.79875361E12, 85.2], [1.798753695E12, 74.4], [1.79875365E12, 82.0], [1.798753735E12, 83.4], [1.798753565E12, 18.2], [1.7987537E12, 75.8], [1.798753615E12, 84.2], [1.79875374E12, 57.6], [1.79875357E12, 41.6], [1.798753655E12, 76.2], [1.79875362E12, 85.6], [1.798753705E12, 81.8], [1.79875366E12, 86.2], [1.798753575E12, 59.2], [1.79875371E12, 82.2], [1.798753625E12, 70.6], [1.79875358E12, 76.2], [1.798753665E12, 79.6], [1.79875363E12, 86.4], [1.798753715E12, 82.4], [1.79875367E12, 89.8], [1.798753585E12, 82.8], [1.798753635E12, 73.2], [1.79875368E12, 85.4], [1.79875359E12, 85.0], [1.798753675E12, 82.8], [1.79875372E12, 80.0], [1.7987536E12, 87.2], [1.798753685E12, 84.4], [1.798753595E12, 81.4], [1.79875364E12, 87.2], [1.798753725E12, 74.2]], "isOverall": false, "label": "Listado de incidencias-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875374E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.79875356E12, "maxY": 89.8, "series": [{"data": [[1.79875369E12, 71.8], [1.798753605E12, 67.4], [1.79875373E12, 87.6], [1.79875356E12, 0.4], [1.798753645E12, 76.6], [1.79875361E12, 85.2], [1.798753695E12, 74.4], [1.79875365E12, 82.0], [1.798753735E12, 83.4], [1.798753565E12, 18.2], [1.7987537E12, 75.8], [1.798753615E12, 84.2], [1.79875374E12, 57.6], [1.79875357E12, 41.6], [1.798753655E12, 76.2], [1.79875362E12, 85.6], [1.798753705E12, 81.8], [1.79875366E12, 86.2], [1.798753575E12, 59.2], [1.79875371E12, 82.2], [1.798753625E12, 70.6], [1.79875358E12, 76.2], [1.798753665E12, 79.6], [1.79875363E12, 86.4], [1.798753715E12, 82.4], [1.79875367E12, 89.8], [1.798753585E12, 82.8], [1.798753635E12, 73.2], [1.79875368E12, 85.4], [1.79875359E12, 85.0], [1.798753675E12, 82.8], [1.79875372E12, 80.0], [1.7987536E12, 87.2], [1.798753685E12, 84.4], [1.798753595E12, 81.4], [1.79875364E12, 87.2], [1.798753725E12, 74.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875374E12, "title": "Total Transactions Per Second"}},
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

