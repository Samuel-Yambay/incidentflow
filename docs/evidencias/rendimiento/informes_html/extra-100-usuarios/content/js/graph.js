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
        data: {"result": {"minY": 8.0, "minX": 0.0, "maxY": 1203.0, "series": [{"data": [[0.0, 8.0], [0.1, 9.0], [0.2, 9.0], [0.3, 9.0], [0.4, 10.0], [0.5, 10.0], [0.6, 10.0], [0.7, 10.0], [0.8, 10.0], [0.9, 10.0], [1.0, 10.0], [1.1, 10.0], [1.2, 10.0], [1.3, 10.0], [1.4, 10.0], [1.5, 11.0], [1.6, 11.0], [1.7, 11.0], [1.8, 11.0], [1.9, 11.0], [2.0, 11.0], [2.1, 11.0], [2.2, 11.0], [2.3, 11.0], [2.4, 11.0], [2.5, 11.0], [2.6, 11.0], [2.7, 11.0], [2.8, 11.0], [2.9, 11.0], [3.0, 11.0], [3.1, 11.0], [3.2, 11.0], [3.3, 11.0], [3.4, 11.0], [3.5, 12.0], [3.6, 12.0], [3.7, 12.0], [3.8, 12.0], [3.9, 12.0], [4.0, 12.0], [4.1, 12.0], [4.2, 12.0], [4.3, 12.0], [4.4, 12.0], [4.5, 12.0], [4.6, 12.0], [4.7, 12.0], [4.8, 12.0], [4.9, 12.0], [5.0, 12.0], [5.1, 12.0], [5.2, 13.0], [5.3, 13.0], [5.4, 13.0], [5.5, 13.0], [5.6, 13.0], [5.7, 13.0], [5.8, 13.0], [5.9, 13.0], [6.0, 13.0], [6.1, 13.0], [6.2, 13.0], [6.3, 13.0], [6.4, 13.0], [6.5, 13.0], [6.6, 13.0], [6.7, 13.0], [6.8, 13.0], [6.9, 14.0], [7.0, 14.0], [7.1, 14.0], [7.2, 14.0], [7.3, 14.0], [7.4, 14.0], [7.5, 14.0], [7.6, 14.0], [7.7, 14.0], [7.8, 14.0], [7.9, 14.0], [8.0, 14.0], [8.1, 14.0], [8.2, 14.0], [8.3, 14.0], [8.4, 14.0], [8.5, 14.0], [8.6, 15.0], [8.7, 15.0], [8.8, 15.0], [8.9, 15.0], [9.0, 15.0], [9.1, 15.0], [9.2, 15.0], [9.3, 15.0], [9.4, 15.0], [9.5, 15.0], [9.6, 15.0], [9.7, 15.0], [9.8, 15.0], [9.9, 15.0], [10.0, 15.0], [10.1, 15.0], [10.2, 15.0], [10.3, 16.0], [10.4, 16.0], [10.5, 16.0], [10.6, 16.0], [10.7, 16.0], [10.8, 16.0], [10.9, 16.0], [11.0, 16.0], [11.1, 16.0], [11.2, 16.0], [11.3, 16.0], [11.4, 16.0], [11.5, 16.0], [11.6, 16.0], [11.7, 16.0], [11.8, 16.0], [11.9, 16.0], [12.0, 17.0], [12.1, 17.0], [12.2, 17.0], [12.3, 17.0], [12.4, 17.0], [12.5, 17.0], [12.6, 17.0], [12.7, 17.0], [12.8, 17.0], [12.9, 17.0], [13.0, 17.0], [13.1, 17.0], [13.2, 18.0], [13.3, 18.0], [13.4, 18.0], [13.5, 18.0], [13.6, 18.0], [13.7, 18.0], [13.8, 18.0], [13.9, 18.0], [14.0, 18.0], [14.1, 18.0], [14.2, 18.0], [14.3, 18.0], [14.4, 18.0], [14.5, 19.0], [14.6, 19.0], [14.7, 19.0], [14.8, 19.0], [14.9, 19.0], [15.0, 19.0], [15.1, 19.0], [15.2, 19.0], [15.3, 19.0], [15.4, 19.0], [15.5, 20.0], [15.6, 20.0], [15.7, 20.0], [15.8, 20.0], [15.9, 20.0], [16.0, 20.0], [16.1, 20.0], [16.2, 20.0], [16.3, 20.0], [16.4, 20.0], [16.5, 20.0], [16.6, 20.0], [16.7, 20.0], [16.8, 21.0], [16.9, 21.0], [17.0, 21.0], [17.1, 21.0], [17.2, 21.0], [17.3, 21.0], [17.4, 21.0], [17.5, 21.0], [17.6, 21.0], [17.7, 21.0], [17.8, 22.0], [17.9, 22.0], [18.0, 22.0], [18.1, 22.0], [18.2, 22.0], [18.3, 22.0], [18.4, 22.0], [18.5, 22.0], [18.6, 22.0], [18.7, 22.0], [18.8, 23.0], [18.9, 23.0], [19.0, 23.0], [19.1, 23.0], [19.2, 23.0], [19.3, 23.0], [19.4, 23.0], [19.5, 23.0], [19.6, 23.0], [19.7, 23.0], [19.8, 24.0], [19.9, 24.0], [20.0, 24.0], [20.1, 24.0], [20.2, 24.0], [20.3, 24.0], [20.4, 24.0], [20.5, 24.0], [20.6, 25.0], [20.7, 25.0], [20.8, 25.0], [20.9, 25.0], [21.0, 25.0], [21.1, 25.0], [21.2, 25.0], [21.3, 25.0], [21.4, 25.0], [21.5, 25.0], [21.6, 26.0], [21.7, 26.0], [21.8, 26.0], [21.9, 26.0], [22.0, 26.0], [22.1, 26.0], [22.2, 26.0], [22.3, 26.0], [22.4, 27.0], [22.5, 27.0], [22.6, 27.0], [22.7, 27.0], [22.8, 27.0], [22.9, 27.0], [23.0, 27.0], [23.1, 27.0], [23.2, 27.0], [23.3, 28.0], [23.4, 28.0], [23.5, 28.0], [23.6, 28.0], [23.7, 28.0], [23.8, 28.0], [23.9, 29.0], [24.0, 29.0], [24.1, 29.0], [24.2, 29.0], [24.3, 29.0], [24.4, 29.0], [24.5, 29.0], [24.6, 29.0], [24.7, 30.0], [24.8, 30.0], [24.9, 30.0], [25.0, 30.0], [25.1, 30.0], [25.2, 30.0], [25.3, 30.0], [25.4, 30.0], [25.5, 30.0], [25.6, 31.0], [25.7, 31.0], [25.8, 31.0], [25.9, 31.0], [26.0, 31.0], [26.1, 31.0], [26.2, 32.0], [26.3, 32.0], [26.4, 32.0], [26.5, 32.0], [26.6, 32.0], [26.7, 32.0], [26.8, 33.0], [26.9, 33.0], [27.0, 33.0], [27.1, 33.0], [27.2, 33.0], [27.3, 33.0], [27.4, 33.0], [27.5, 34.0], [27.6, 34.0], [27.7, 34.0], [27.8, 34.0], [27.9, 34.0], [28.0, 34.0], [28.1, 34.0], [28.2, 35.0], [28.3, 35.0], [28.4, 35.0], [28.5, 35.0], [28.6, 35.0], [28.7, 35.0], [28.8, 36.0], [28.9, 36.0], [29.0, 36.0], [29.1, 36.0], [29.2, 36.0], [29.3, 36.0], [29.4, 36.0], [29.5, 37.0], [29.6, 37.0], [29.7, 37.0], [29.8, 37.0], [29.9, 37.0], [30.0, 37.0], [30.1, 37.0], [30.2, 38.0], [30.3, 38.0], [30.4, 38.0], [30.5, 38.0], [30.6, 38.0], [30.7, 38.0], [30.8, 38.0], [30.9, 39.0], [31.0, 39.0], [31.1, 39.0], [31.2, 39.0], [31.3, 39.0], [31.4, 39.0], [31.5, 40.0], [31.6, 40.0], [31.7, 40.0], [31.8, 40.0], [31.9, 40.0], [32.0, 40.0], [32.1, 41.0], [32.2, 41.0], [32.3, 41.0], [32.4, 41.0], [32.5, 41.0], [32.6, 41.0], [32.7, 42.0], [32.8, 42.0], [32.9, 42.0], [33.0, 42.0], [33.1, 42.0], [33.2, 42.0], [33.3, 43.0], [33.4, 43.0], [33.5, 43.0], [33.6, 43.0], [33.7, 44.0], [33.8, 44.0], [33.9, 44.0], [34.0, 44.0], [34.1, 44.0], [34.2, 44.0], [34.3, 44.0], [34.4, 45.0], [34.5, 45.0], [34.6, 45.0], [34.7, 45.0], [34.8, 45.0], [34.9, 45.0], [35.0, 45.0], [35.1, 46.0], [35.2, 46.0], [35.3, 46.0], [35.4, 46.0], [35.5, 46.0], [35.6, 46.0], [35.7, 47.0], [35.8, 47.0], [35.9, 47.0], [36.0, 47.0], [36.1, 47.0], [36.2, 48.0], [36.3, 48.0], [36.4, 48.0], [36.5, 48.0], [36.6, 48.0], [36.7, 48.0], [36.8, 49.0], [36.9, 49.0], [37.0, 49.0], [37.1, 49.0], [37.2, 49.0], [37.3, 49.0], [37.4, 50.0], [37.5, 50.0], [37.6, 50.0], [37.7, 50.0], [37.8, 50.0], [37.9, 50.0], [38.0, 51.0], [38.1, 51.0], [38.2, 51.0], [38.3, 51.0], [38.4, 51.0], [38.5, 51.0], [38.6, 52.0], [38.7, 52.0], [38.8, 52.0], [38.9, 52.0], [39.0, 52.0], [39.1, 53.0], [39.2, 53.0], [39.3, 53.0], [39.4, 53.0], [39.5, 53.0], [39.6, 53.0], [39.7, 54.0], [39.8, 54.0], [39.9, 54.0], [40.0, 54.0], [40.1, 54.0], [40.2, 54.0], [40.3, 55.0], [40.4, 55.0], [40.5, 55.0], [40.6, 55.0], [40.7, 55.0], [40.8, 55.0], [40.9, 56.0], [41.0, 56.0], [41.1, 56.0], [41.2, 56.0], [41.3, 56.0], [41.4, 57.0], [41.5, 57.0], [41.6, 57.0], [41.7, 57.0], [41.8, 57.0], [41.9, 58.0], [42.0, 58.0], [42.1, 58.0], [42.2, 58.0], [42.3, 58.0], [42.4, 59.0], [42.5, 59.0], [42.6, 59.0], [42.7, 59.0], [42.8, 59.0], [42.9, 59.0], [43.0, 60.0], [43.1, 60.0], [43.2, 60.0], [43.3, 60.0], [43.4, 60.0], [43.5, 60.0], [43.6, 61.0], [43.7, 61.0], [43.8, 61.0], [43.9, 61.0], [44.0, 62.0], [44.1, 62.0], [44.2, 62.0], [44.3, 62.0], [44.4, 62.0], [44.5, 63.0], [44.6, 63.0], [44.7, 63.0], [44.8, 63.0], [44.9, 63.0], [45.0, 63.0], [45.1, 63.0], [45.2, 64.0], [45.3, 64.0], [45.4, 64.0], [45.5, 64.0], [45.6, 64.0], [45.7, 64.0], [45.8, 65.0], [45.9, 65.0], [46.0, 65.0], [46.1, 65.0], [46.2, 66.0], [46.3, 66.0], [46.4, 66.0], [46.5, 66.0], [46.6, 67.0], [46.7, 67.0], [46.8, 67.0], [46.9, 67.0], [47.0, 67.0], [47.1, 68.0], [47.2, 68.0], [47.3, 68.0], [47.4, 68.0], [47.5, 68.0], [47.6, 69.0], [47.7, 69.0], [47.8, 69.0], [47.9, 69.0], [48.0, 69.0], [48.1, 70.0], [48.2, 70.0], [48.3, 70.0], [48.4, 70.0], [48.5, 70.0], [48.6, 71.0], [48.7, 71.0], [48.8, 71.0], [48.9, 71.0], [49.0, 72.0], [49.1, 72.0], [49.2, 72.0], [49.3, 72.0], [49.4, 72.0], [49.5, 72.0], [49.6, 73.0], [49.7, 73.0], [49.8, 73.0], [49.9, 73.0], [50.0, 73.0], [50.1, 74.0], [50.2, 74.0], [50.3, 74.0], [50.4, 74.0], [50.5, 74.0], [50.6, 75.0], [50.7, 75.0], [50.8, 75.0], [50.9, 75.0], [51.0, 76.0], [51.1, 76.0], [51.2, 76.0], [51.3, 76.0], [51.4, 76.0], [51.5, 77.0], [51.6, 77.0], [51.7, 77.0], [51.8, 78.0], [51.9, 78.0], [52.0, 78.0], [52.1, 78.0], [52.2, 78.0], [52.3, 79.0], [52.4, 79.0], [52.5, 79.0], [52.6, 79.0], [52.7, 80.0], [52.8, 80.0], [52.9, 80.0], [53.0, 80.0], [53.1, 81.0], [53.2, 81.0], [53.3, 81.0], [53.4, 82.0], [53.5, 82.0], [53.6, 82.0], [53.7, 82.0], [53.8, 83.0], [53.9, 83.0], [54.0, 83.0], [54.1, 83.0], [54.2, 83.0], [54.3, 84.0], [54.4, 84.0], [54.5, 84.0], [54.6, 84.0], [54.7, 85.0], [54.8, 85.0], [54.9, 85.0], [55.0, 85.0], [55.1, 85.0], [55.2, 86.0], [55.3, 86.0], [55.4, 86.0], [55.5, 87.0], [55.6, 87.0], [55.7, 87.0], [55.8, 87.0], [55.9, 87.0], [56.0, 88.0], [56.1, 88.0], [56.2, 88.0], [56.3, 89.0], [56.4, 89.0], [56.5, 89.0], [56.6, 89.0], [56.7, 90.0], [56.8, 90.0], [56.9, 90.0], [57.0, 90.0], [57.1, 91.0], [57.2, 91.0], [57.3, 91.0], [57.4, 92.0], [57.5, 92.0], [57.6, 92.0], [57.7, 92.0], [57.8, 92.0], [57.9, 93.0], [58.0, 93.0], [58.1, 93.0], [58.2, 93.0], [58.3, 94.0], [58.4, 94.0], [58.5, 94.0], [58.6, 94.0], [58.7, 95.0], [58.8, 95.0], [58.9, 95.0], [59.0, 95.0], [59.1, 96.0], [59.2, 96.0], [59.3, 96.0], [59.4, 97.0], [59.5, 97.0], [59.6, 97.0], [59.7, 97.0], [59.8, 98.0], [59.9, 98.0], [60.0, 98.0], [60.1, 98.0], [60.2, 98.0], [60.3, 99.0], [60.4, 99.0], [60.5, 99.0], [60.6, 100.0], [60.7, 100.0], [60.8, 100.0], [60.9, 101.0], [61.0, 101.0], [61.1, 101.0], [61.2, 101.0], [61.3, 102.0], [61.4, 102.0], [61.5, 102.0], [61.6, 102.0], [61.7, 103.0], [61.8, 103.0], [61.9, 103.0], [62.0, 104.0], [62.1, 104.0], [62.2, 104.0], [62.3, 105.0], [62.4, 105.0], [62.5, 105.0], [62.6, 106.0], [62.7, 106.0], [62.8, 106.0], [62.9, 107.0], [63.0, 107.0], [63.1, 107.0], [63.2, 108.0], [63.3, 108.0], [63.4, 108.0], [63.5, 109.0], [63.6, 109.0], [63.7, 109.0], [63.8, 110.0], [63.9, 110.0], [64.0, 110.0], [64.1, 111.0], [64.2, 111.0], [64.3, 111.0], [64.4, 111.0], [64.5, 112.0], [64.6, 112.0], [64.7, 112.0], [64.8, 112.0], [64.9, 113.0], [65.0, 113.0], [65.1, 114.0], [65.2, 114.0], [65.3, 114.0], [65.4, 115.0], [65.5, 115.0], [65.6, 116.0], [65.7, 116.0], [65.8, 117.0], [65.9, 117.0], [66.0, 117.0], [66.1, 117.0], [66.2, 118.0], [66.3, 118.0], [66.4, 118.0], [66.5, 119.0], [66.6, 119.0], [66.7, 119.0], [66.8, 120.0], [66.9, 120.0], [67.0, 121.0], [67.1, 121.0], [67.2, 121.0], [67.3, 122.0], [67.4, 122.0], [67.5, 123.0], [67.6, 123.0], [67.7, 123.0], [67.8, 124.0], [67.9, 124.0], [68.0, 124.0], [68.1, 125.0], [68.2, 125.0], [68.3, 125.0], [68.4, 126.0], [68.5, 126.0], [68.6, 126.0], [68.7, 127.0], [68.8, 127.0], [68.9, 127.0], [69.0, 128.0], [69.1, 128.0], [69.2, 128.0], [69.3, 129.0], [69.4, 129.0], [69.5, 130.0], [69.6, 130.0], [69.7, 130.0], [69.8, 131.0], [69.9, 131.0], [70.0, 131.0], [70.1, 132.0], [70.2, 132.0], [70.3, 132.0], [70.4, 133.0], [70.5, 133.0], [70.6, 133.0], [70.7, 134.0], [70.8, 134.0], [70.9, 135.0], [71.0, 135.0], [71.1, 135.0], [71.2, 136.0], [71.3, 136.0], [71.4, 136.0], [71.5, 136.0], [71.6, 137.0], [71.7, 137.0], [71.8, 138.0], [71.9, 138.0], [72.0, 139.0], [72.1, 139.0], [72.2, 140.0], [72.3, 140.0], [72.4, 140.0], [72.5, 141.0], [72.6, 141.0], [72.7, 142.0], [72.8, 142.0], [72.9, 143.0], [73.0, 143.0], [73.1, 143.0], [73.2, 144.0], [73.3, 144.0], [73.4, 145.0], [73.5, 145.0], [73.6, 146.0], [73.7, 147.0], [73.8, 147.0], [73.9, 147.0], [74.0, 148.0], [74.1, 148.0], [74.2, 148.0], [74.3, 149.0], [74.4, 150.0], [74.5, 150.0], [74.6, 150.0], [74.7, 151.0], [74.8, 151.0], [74.9, 152.0], [75.0, 152.0], [75.1, 152.0], [75.2, 153.0], [75.3, 153.0], [75.4, 154.0], [75.5, 155.0], [75.6, 155.0], [75.7, 156.0], [75.8, 156.0], [75.9, 156.0], [76.0, 157.0], [76.1, 158.0], [76.2, 158.0], [76.3, 159.0], [76.4, 159.0], [76.5, 160.0], [76.6, 160.0], [76.7, 160.0], [76.8, 161.0], [76.9, 161.0], [77.0, 162.0], [77.1, 162.0], [77.2, 163.0], [77.3, 163.0], [77.4, 164.0], [77.5, 164.0], [77.6, 164.0], [77.7, 165.0], [77.8, 165.0], [77.9, 166.0], [78.0, 166.0], [78.1, 167.0], [78.2, 167.0], [78.3, 167.0], [78.4, 168.0], [78.5, 168.0], [78.6, 169.0], [78.7, 169.0], [78.8, 169.0], [78.9, 170.0], [79.0, 170.0], [79.1, 171.0], [79.2, 172.0], [79.3, 172.0], [79.4, 173.0], [79.5, 173.0], [79.6, 173.0], [79.7, 174.0], [79.8, 175.0], [79.9, 175.0], [80.0, 176.0], [80.1, 177.0], [80.2, 177.0], [80.3, 178.0], [80.4, 178.0], [80.5, 179.0], [80.6, 179.0], [80.7, 180.0], [80.8, 181.0], [80.9, 182.0], [81.0, 182.0], [81.1, 183.0], [81.2, 183.0], [81.3, 184.0], [81.4, 184.0], [81.5, 184.0], [81.6, 185.0], [81.7, 185.0], [81.8, 186.0], [81.9, 187.0], [82.0, 188.0], [82.1, 188.0], [82.2, 189.0], [82.3, 190.0], [82.4, 191.0], [82.5, 191.0], [82.6, 192.0], [82.7, 193.0], [82.8, 194.0], [82.9, 194.0], [83.0, 195.0], [83.1, 195.0], [83.2, 196.0], [83.3, 196.0], [83.4, 197.0], [83.5, 198.0], [83.6, 198.0], [83.7, 199.0], [83.8, 200.0], [83.9, 200.0], [84.0, 201.0], [84.1, 201.0], [84.2, 201.0], [84.3, 203.0], [84.4, 204.0], [84.5, 204.0], [84.6, 205.0], [84.7, 206.0], [84.8, 206.0], [84.9, 207.0], [85.0, 208.0], [85.1, 209.0], [85.2, 210.0], [85.3, 210.0], [85.4, 211.0], [85.5, 211.0], [85.6, 212.0], [85.7, 213.0], [85.8, 214.0], [85.9, 214.0], [86.0, 215.0], [86.1, 216.0], [86.2, 217.0], [86.3, 218.0], [86.4, 218.0], [86.5, 220.0], [86.6, 221.0], [86.7, 222.0], [86.8, 223.0], [86.9, 224.0], [87.0, 225.0], [87.1, 226.0], [87.2, 228.0], [87.3, 228.0], [87.4, 229.0], [87.5, 229.0], [87.6, 230.0], [87.7, 232.0], [87.8, 233.0], [87.9, 234.0], [88.0, 235.0], [88.1, 237.0], [88.2, 238.0], [88.3, 239.0], [88.4, 240.0], [88.5, 241.0], [88.6, 243.0], [88.7, 244.0], [88.8, 245.0], [88.9, 246.0], [89.0, 247.0], [89.1, 249.0], [89.2, 251.0], [89.3, 253.0], [89.4, 254.0], [89.5, 256.0], [89.6, 259.0], [89.7, 260.0], [89.8, 261.0], [89.9, 262.0], [90.0, 264.0], [90.1, 267.0], [90.2, 269.0], [90.3, 270.0], [90.4, 273.0], [90.5, 275.0], [90.6, 277.0], [90.7, 279.0], [90.8, 282.0], [90.9, 283.0], [91.0, 285.0], [91.1, 286.0], [91.2, 288.0], [91.3, 290.0], [91.4, 292.0], [91.5, 295.0], [91.6, 296.0], [91.7, 299.0], [91.8, 302.0], [91.9, 304.0], [92.0, 306.0], [92.1, 310.0], [92.2, 311.0], [92.3, 314.0], [92.4, 316.0], [92.5, 318.0], [92.6, 321.0], [92.7, 323.0], [92.8, 326.0], [92.9, 329.0], [93.0, 330.0], [93.1, 336.0], [93.2, 337.0], [93.3, 342.0], [93.4, 344.0], [93.5, 347.0], [93.6, 350.0], [93.7, 352.0], [93.8, 358.0], [93.9, 362.0], [94.0, 365.0], [94.1, 368.0], [94.2, 372.0], [94.3, 377.0], [94.4, 381.0], [94.5, 386.0], [94.6, 392.0], [94.7, 399.0], [94.8, 411.0], [94.9, 417.0], [95.0, 424.0], [95.1, 431.0], [95.2, 437.0], [95.3, 445.0], [95.4, 455.0], [95.5, 461.0], [95.6, 470.0], [95.7, 476.0], [95.8, 483.0], [95.9, 490.0], [96.0, 503.0], [96.1, 513.0], [96.2, 524.0], [96.3, 535.0], [96.4, 546.0], [96.5, 551.0], [96.6, 561.0], [96.7, 568.0], [96.8, 572.0], [96.9, 579.0], [97.0, 591.0], [97.1, 596.0], [97.2, 603.0], [97.3, 611.0], [97.4, 623.0], [97.5, 629.0], [97.6, 636.0], [97.7, 641.0], [97.8, 650.0], [97.9, 659.0], [98.0, 664.0], [98.1, 674.0], [98.2, 684.0], [98.3, 697.0], [98.4, 702.0], [98.5, 710.0], [98.6, 718.0], [98.7, 726.0], [98.8, 737.0], [98.9, 749.0], [99.0, 766.0], [99.1, 778.0], [99.2, 827.0], [99.3, 865.0], [99.4, 923.0], [99.5, 954.0], [99.6, 997.0], [99.7, 1020.0], [99.8, 1067.0], [99.9, 1095.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6296.0, "series": [{"data": [[0.0, 6296.0], [600.0, 129.0], [700.0, 83.0], [200.0, 827.0], [800.0, 19.0], [900.0, 27.0], [1000.0, 32.0], [1100.0, 8.0], [300.0, 309.0], [1200.0, 1.0], [100.0, 2418.0], [400.0, 132.0], [500.0, 120.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 419.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1.500ms"], [2, "Requests having \nresponse time > 1.500ms"], [3, "Requests in error"]], "maxY": 9982.0, "series": [{"data": [[0.0, 9982.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 419.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1.500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1.500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 15.647058823529413, "minX": 1.79875331E12, "maxY": 100.0, "series": [{"data": [[1.79875339E12, 100.0], [1.798753475E12, 100.0], [1.798753345E12, 100.0], [1.79875343E12, 100.0], [1.79875331E12, 15.647058823529413], [1.798753395E12, 100.0], [1.79875344E12, 100.0], [1.79875335E12, 100.0], [1.798753435E12, 100.0], [1.79875348E12, 100.0], [1.798753315E12, 34.977011494252864], [1.79875336E12, 100.0], [1.798753445E12, 100.0], [1.798753355E12, 100.0], [1.7987534E12, 100.0], [1.798753485E12, 98.36305732484074], [1.798753365E12, 100.0], [1.79875345E12, 100.0], [1.79875332E12, 58.47368421052631], [1.798753405E12, 100.0], [1.79875349E12, 36.666666666666664], [1.79875337E12, 100.0], [1.798753455E12, 100.0], [1.798753325E12, 83.616], [1.79875341E12, 100.0], [1.79875346E12, 100.0], [1.798753375E12, 100.0], [1.79875333E12, 99.68350168350167], [1.798753415E12, 100.0], [1.79875338E12, 100.0], [1.798753465E12, 100.0], [1.79875342E12, 100.0], [1.798753335E12, 100.0], [1.798753385E12, 100.0], [1.79875347E12, 100.0], [1.79875334E12, 100.0], [1.798753425E12, 100.0]], "isOverall": false, "label": "Usuarios consultando", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875349E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 11.0, "minX": 1.0, "maxY": 297.6, "series": [{"data": [[2.0, 15.0], [3.0, 25.0], [4.0, 27.0], [5.0, 55.0], [6.0, 73.0], [7.0, 78.0], [8.0, 85.0], [9.0, 64.0], [10.0, 40.0], [11.0, 81.0], [12.0, 44.0], [13.0, 115.0], [14.0, 67.0], [15.0, 81.5], [16.0, 50.0], [17.0, 12.0], [18.0, 70.25], [19.0, 40.2], [20.0, 73.0], [21.0, 100.5], [23.0, 11.0], [24.0, 78.57142857142857], [25.0, 47.8], [26.0, 14.0], [27.0, 93.75], [28.0, 58.5], [29.0, 57.666666666666664], [30.0, 67.66666666666666], [31.0, 59.333333333333336], [32.0, 44.0], [33.0, 44.714285714285715], [34.0, 59.0], [35.0, 25.42857142857143], [36.0, 27.285714285714285], [37.0, 15.5], [38.0, 13.0], [39.0, 15.0], [40.0, 12.166666666666668], [41.0, 20.599999999999998], [42.0, 18.0], [43.0, 14.666666666666666], [44.0, 14.0], [45.0, 20.333333333333336], [46.0, 21.8], [47.0, 18.166666666666664], [48.0, 12.8], [49.0, 35.55555555555556], [50.0, 37.44444444444444], [51.0, 18.428571428571427], [52.0, 16.285714285714285], [53.0, 27.5], [54.0, 27.75], [55.0, 21.75], [56.0, 22.0], [57.0, 39.785714285714285], [58.0, 12.0], [59.0, 64.375], [60.0, 13.75], [61.0, 74.16666666666667], [62.0, 51.81818181818181], [63.0, 61.7857142857143], [64.0, 48.0], [65.0, 16.125], [66.0, 49.63636363636364], [67.0, 14.25], [68.0, 62.900000000000006], [69.0, 53.0], [70.0, 35.888888888888886], [71.0, 34.36363636363637], [72.0, 50.166666666666664], [73.0, 59.93333333333332], [74.0, 33.0], [75.0, 61.5], [76.0, 42.3], [77.0, 24.0], [78.0, 80.33333333333333], [79.0, 131.14285714285714], [80.0, 220.76923076923075], [81.0, 169.22222222222217], [82.0, 58.250000000000014], [83.0, 72.15384615384616], [84.0, 18.166666666666664], [85.0, 79.0], [86.0, 43.81818181818183], [87.0, 57.18181818181818], [88.0, 133.42857142857142], [89.0, 286.3076923076923], [90.0, 297.6], [91.0, 161.49999999999997], [92.0, 23.923076923076923], [93.0, 33.142857142857146], [94.0, 50.5], [95.0, 77.42857142857143], [96.0, 40.857142857142854], [97.0, 47.99999999999999], [98.0, 44.0], [99.0, 41.42857142857143], [100.0, 126.72667353244097], [1.0, 39.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}, {"data": [[97.74483222767033, 122.67781944043864]], "isOverall": false, "label": "Listado de incidencias-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1363.0, "minX": 1.79875331E12, "maxY": 629369.0, "series": [{"data": [[1.79875339E12, 571351.6], [1.798753475E12, 615001.6], [1.798753345E12, 581001.6], [1.79875343E12, 613569.6], [1.79875331E12, 33451.2], [1.798753395E12, 581870.8], [1.79875344E12, 627684.0], [1.79875335E12, 629369.0], [1.798753435E12, 584970.2], [1.79875348E12, 590712.2], [1.798753315E12, 165829.2], [1.79875336E12, 626280.2], [1.798753445E12, 611757.4], [1.798753355E12, 601574.4], [1.7987534E12, 587564.4], [1.798753485E12, 603753.8], [1.798753365E12, 527064.6], [1.79875345E12, 601887.2], [1.79875332E12, 331221.2], [1.798753405E12, 568834.0], [1.79875349E12, 128027.0], [1.79875337E12, 594343.6], [1.798753455E12, 517815.8], [1.798753325E12, 481140.6], [1.79875341E12, 598408.8], [1.79875346E12, 613593.0], [1.798753375E12, 578149.8], [1.79875333E12, 562622.6], [1.798753415E12, 602694.8], [1.79875338E12, 590220.6], [1.798753465E12, 586915.8], [1.79875342E12, 589444.4], [1.798753335E12, 606099.6], [1.798753385E12, 471196.8], [1.79875347E12, 610055.8], [1.79875334E12, 601420.8], [1.798753425E12, 626599.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79875339E12, 23720.8], [1.798753475E12, 25553.2], [1.798753345E12, 24505.0], [1.79875343E12, 25719.0], [1.79875331E12, 1363.0], [1.798753395E12, 24427.4], [1.79875344E12, 26293.6], [1.79875335E12, 26126.4], [1.798753435E12, 24356.4], [1.79875348E12, 24530.2], [1.798753315E12, 6986.4], [1.79875336E12, 26194.8], [1.798753445E12, 25397.6], [1.798753355E12, 25169.8], [1.7987534E12, 24598.2], [1.798753485E12, 25217.0], [1.798753365E12, 22190.8], [1.79875345E12, 25147.8], [1.79875332E12, 13749.6], [1.798753405E12, 23712.2], [1.79875349E12, 5810.4], [1.79875337E12, 24670.2], [1.798753455E12, 21635.0], [1.798753325E12, 20082.8], [1.79875341E12, 24748.4], [1.79875346E12, 25717.4], [1.798753375E12, 24034.2], [1.79875333E12, 23890.6], [1.798753415E12, 25318.6], [1.79875338E12, 24835.8], [1.798753465E12, 24413.0], [1.79875342E12, 24663.4], [1.798753335E12, 24977.8], [1.798753385E12, 19612.6], [1.79875347E12, 25565.0], [1.79875334E12, 24916.6], [1.798753425E12, 26133.6]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875349E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 13.529411764705882, "minX": 1.79875331E12, "maxY": 571.2008196721315, "series": [{"data": [[1.79875339E12, 140.6305084745764], [1.798753475E12, 111.95597484276723], [1.798753345E12, 103.10491803278676], [1.79875343E12, 71.78124999999999], [1.79875331E12, 13.529411764705882], [1.798753395E12, 219.6052631578949], [1.79875344E12, 85.72477064220182], [1.79875335E12, 66.21538461538461], [1.798753435E12, 138.17821782178217], [1.79875348E12, 117.39672131147546], [1.798753315E12, 17.758620689655167], [1.79875336E12, 70.53374233128831], [1.798753445E12, 94.58860759493668], [1.798753355E12, 57.40894568690096], [1.7987534E12, 74.02941176470587], [1.798753485E12, 86.85987261146497], [1.798753365E12, 285.63043478260875], [1.79875345E12, 83.27156549520772], [1.79875332E12, 25.070175438596483], [1.798753405E12, 221.2474576271187], [1.79875349E12, 109.15277777777779], [1.79875337E12, 117.85667752442988], [1.798753455E12, 255.44609665427498], [1.798753325E12, 98.03999999999994], [1.79875341E12, 73.83766233766235], [1.79875346E12, 83.65937500000004], [1.798753375E12, 131.66889632107024], [1.79875333E12, 174.3333333333333], [1.798753415E12, 113.15555555555557], [1.79875338E12, 142.89320388349523], [1.798753465E12, 57.717105263157876], [1.79875342E12, 68.9771986970684], [1.798753335E12, 79.75562700964635], [1.798753385E12, 571.2008196721315], [1.79875347E12, 71.44968553459117], [1.79875334E12, 67.21290322580643], [1.798753425E12, 151.67384615384614]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875349E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 13.352941176470587, "minX": 1.79875331E12, "maxY": 571.1106557377051, "series": [{"data": [[1.79875339E12, 140.5932203389829], [1.798753475E12, 111.92138364779879], [1.798753345E12, 103.01639344262304], [1.79875343E12, 71.74375000000006], [1.79875331E12, 13.352941176470587], [1.798753395E12, 219.55263157894737], [1.79875344E12, 85.70948012232414], [1.79875335E12, 66.19692307692307], [1.798753435E12, 138.15511551155114], [1.79875348E12, 117.38032786885249], [1.798753315E12, 17.70114942528735], [1.79875336E12, 70.50306748466261], [1.798753445E12, 94.56645569620251], [1.798753355E12, 57.38658146964859], [1.7987534E12, 74.00653594771241], [1.798753485E12, 86.84713375796173], [1.798753365E12, 285.572463768116], [1.79875345E12, 83.25239616613413], [1.79875332E12, 24.964912280701757], [1.798753405E12, 221.22711864406784], [1.79875349E12, 109.15277777777779], [1.79875337E12, 117.82736156351797], [1.798753455E12, 255.42750929368034], [1.798753325E12, 97.9640000000001], [1.79875341E12, 73.8214285714286], [1.79875346E12, 83.61874999999996], [1.798753375E12, 131.6354515050167], [1.79875333E12, 174.28956228956233], [1.798753415E12, 113.12698412698408], [1.79875338E12, 142.85436893203888], [1.798753465E12, 57.69736842105265], [1.79875342E12, 68.96416938110751], [1.798753335E12, 79.7170418006431], [1.798753385E12, 571.1106557377051], [1.79875347E12, 71.4150943396227], [1.79875334E12, 67.16129032258071], [1.798753425E12, 151.6646153846155]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875349E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79875331E12, "maxY": 0.18032786885245902, "series": [{"data": [[1.79875339E12, 0.0711864406779662], [1.798753475E12, 0.0], [1.798753345E12, 0.0], [1.79875343E12, 0.06250000000000001], [1.79875331E12, 0.0], [1.798753395E12, 0.0], [1.79875344E12, 0.143730886850153], [1.79875335E12, 0.0], [1.798753435E12, 0.11881188118811892], [1.79875348E12, 0.0], [1.798753315E12, 0.0], [1.79875336E12, 0.0], [1.798753445E12, 0.11075949367088612], [1.798753355E12, 0.0], [1.7987534E12, 0.0], [1.798753485E12, 0.0], [1.798753365E12, 0.0], [1.79875345E12, 0.08626198083067103], [1.79875332E12, 0.0], [1.798753405E12, 0.0], [1.79875349E12, 0.0], [1.79875337E12, 0.09446254071661235], [1.798753455E12, 0.0], [1.798753325E12, 0.0], [1.79875341E12, 0.0], [1.79875346E12, 0.0], [1.798753375E12, 0.15050167224080277], [1.79875333E12, 0.0], [1.798753415E12, 0.0], [1.79875338E12, 0.1359223300970874], [1.798753465E12, 0.0], [1.79875342E12, 0.0], [1.798753335E12, 0.0], [1.798753385E12, 0.18032786885245902], [1.79875347E12, 0.0], [1.79875334E12, 0.0], [1.798753425E12, 0.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875349E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 8.0, "minX": 1.79875331E12, "maxY": 1203.0, "series": [{"data": [[1.79875339E12, 423.0], [1.798753475E12, 262.0], [1.798753345E12, 350.0], [1.79875343E12, 252.0], [1.79875331E12, 19.0], [1.798753395E12, 672.0], [1.79875344E12, 273.0], [1.79875335E12, 222.0], [1.798753435E12, 415.0], [1.79875348E12, 317.0], [1.798753315E12, 41.0], [1.79875336E12, 256.0], [1.798753445E12, 249.0], [1.798753355E12, 204.0], [1.7987534E12, 220.0], [1.798753485E12, 273.0], [1.798753365E12, 809.0], [1.79875345E12, 201.0], [1.79875332E12, 94.0], [1.798753405E12, 772.0], [1.79875349E12, 246.0], [1.79875337E12, 379.0], [1.798753455E12, 777.0], [1.798753325E12, 378.0], [1.79875341E12, 297.0], [1.79875346E12, 246.0], [1.798753375E12, 563.0], [1.79875333E12, 782.0], [1.798753415E12, 442.0], [1.79875338E12, 390.0], [1.798753465E12, 218.0], [1.79875342E12, 248.0], [1.798753335E12, 207.0], [1.798753385E12, 1203.0], [1.79875347E12, 229.0], [1.79875334E12, 206.0], [1.798753425E12, 392.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79875339E12, 9.0], [1.798753475E12, 9.0], [1.798753345E12, 9.0], [1.79875343E12, 9.0], [1.79875331E12, 10.0], [1.798753395E12, 8.0], [1.79875344E12, 8.0], [1.79875335E12, 8.0], [1.798753435E12, 10.0], [1.79875348E12, 9.0], [1.798753315E12, 10.0], [1.79875336E12, 10.0], [1.798753445E12, 9.0], [1.798753355E12, 10.0], [1.7987534E12, 9.0], [1.798753485E12, 9.0], [1.798753365E12, 11.0], [1.79875345E12, 10.0], [1.79875332E12, 10.0], [1.798753405E12, 9.0], [1.79875349E12, 8.0], [1.79875337E12, 11.0], [1.798753455E12, 11.0], [1.798753325E12, 9.0], [1.79875341E12, 10.0], [1.79875346E12, 9.0], [1.798753375E12, 10.0], [1.79875333E12, 8.0], [1.798753415E12, 9.0], [1.79875338E12, 10.0], [1.798753465E12, 9.0], [1.79875342E12, 9.0], [1.798753335E12, 11.0], [1.798753385E12, 11.0], [1.79875347E12, 10.0], [1.79875334E12, 9.0], [1.798753425E12, 8.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79875339E12, 293.6000000000003], [1.798753475E12, 191.0], [1.798753345E12, 235.0], [1.79875343E12, 150.90000000000003], [1.79875331E12, 19.0], [1.798753395E12, 550.5], [1.79875344E12, 194.2], [1.79875335E12, 129.0], [1.798753435E12, 284.0], [1.79875348E12, 217.40000000000003], [1.798753315E12, 30.0], [1.79875336E12, 163.3], [1.798753445E12, 209.3], [1.798753355E12, 114.60000000000002], [1.7987534E12, 148.3], [1.798753485E12, 185.0], [1.798753365E12, 692.1000000000001], [1.79875345E12, 148.0], [1.79875332E12, 50.80000000000001], [1.798753405E12, 702.8000000000001], [1.79875349E12, 202.5], [1.79875337E12, 267.79999999999995], [1.798753455E12, 662.0], [1.798753325E12, 261.8], [1.79875341E12, 179.20000000000005], [1.79875346E12, 169.90000000000003], [1.798753375E12, 343.0], [1.79875333E12, 544.5999999999999], [1.798753415E12, 316.60000000000014], [1.79875338E12, 285.0], [1.798753465E12, 123.5], [1.79875342E12, 165.0], [1.798753335E12, 143.40000000000003], [1.798753385E12, 1049.5], [1.79875347E12, 154.30000000000007], [1.79875334E12, 130.0], [1.798753425E12, 295.80000000000007]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79875339E12, 399.8000000000004], [1.798753475E12, 256.62], [1.798753345E12, 320.76], [1.79875343E12, 238.11000000000018], [1.79875331E12, 19.0], [1.798753395E12, 653.6499999999999], [1.79875344E12, 258.0399999999998], [1.79875335E12, 207.48000000000002], [1.798753435E12, 362.91999999999996], [1.79875348E12, 274.88], [1.798753315E12, 41.0], [1.79875336E12, 245.11000000000013], [1.798753445E12, 242.48999999999995], [1.798753355E12, 169.72000000000003], [1.7987534E12, 210.86], [1.798753485E12, 239.10000000000014], [1.798753365E12, 793.46], [1.79875345E12, 191.8800000000001], [1.79875332E12, 86.08000000000001], [1.798753405E12, 754.3600000000001], [1.79875349E12, 246.0], [1.79875337E12, 362.76000000000005], [1.798753455E12, 773.6], [1.798753325E12, 366.96000000000004], [1.79875341E12, 292.82000000000005], [1.79875346E12, 228.79000000000002], [1.798753375E12, 497.0], [1.79875333E12, 714.4399999999996], [1.798753415E12, 430.67999999999995], [1.79875338E12, 363.7999999999997], [1.798753465E12, 213.74999999999994], [1.79875342E12, 240.92000000000002], [1.798753335E12, 184.88], [1.798753385E12, 1179.3000000000002], [1.79875347E12, 216.67000000000002], [1.79875334E12, 175.4599999999998], [1.798753425E12, 372.9200000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79875339E12, 133.0], [1.798753475E12, 113.5], [1.798753345E12, 66.0], [1.79875343E12, 57.0], [1.79875331E12, 13.0], [1.798753395E12, 155.0], [1.79875344E12, 64.0], [1.79875335E12, 58.0], [1.798753435E12, 127.0], [1.79875348E12, 115.0], [1.798753315E12, 15.0], [1.79875336E12, 54.0], [1.798753445E12, 81.5], [1.798753355E12, 50.0], [1.7987534E12, 63.0], [1.798753485E12, 69.0], [1.798753365E12, 221.5], [1.79875345E12, 82.0], [1.79875332E12, 19.0], [1.798753405E12, 92.0], [1.79875349E12, 123.0], [1.79875337E12, 84.0], [1.798753455E12, 92.0], [1.798753325E12, 56.0], [1.79875341E12, 54.0], [1.79875346E12, 67.5], [1.798753375E12, 97.0], [1.79875333E12, 71.0], [1.798753415E12, 55.0], [1.79875338E12, 133.0], [1.798753465E12, 46.5], [1.79875342E12, 45.0], [1.798753335E12, 76.0], [1.798753385E12, 581.0], [1.79875347E12, 56.0], [1.79875334E12, 63.0], [1.798753425E12, 158.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79875339E12, 353.2], [1.798753475E12, 226.10000000000002], [1.798753345E12, 258.4], [1.79875343E12, 178.95], [1.79875331E12, 19.0], [1.798753395E12, 605.0], [1.79875344E12, 216.0], [1.79875335E12, 160.19999999999993], [1.798753435E12, 310.8], [1.79875348E12, 233.0], [1.798753315E12, 35.19999999999999], [1.79875336E12, 195.0], [1.798753445E12, 224.0], [1.798753355E12, 127.90000000000003], [1.7987534E12, 164.29999999999995], [1.798753485E12, 207.0], [1.798753365E12, 749.15], [1.79875345E12, 167.3], [1.79875332E12, 66.4], [1.798753405E12, 726.8], [1.79875349E12, 219.24999999999991], [1.79875337E12, 329.59999999999997], [1.798753455E12, 696.0], [1.798753325E12, 324.24999999999994], [1.79875341E12, 259.55], [1.79875346E12, 191.64999999999992], [1.798753375E12, 412.0], [1.79875333E12, 584.3999999999999], [1.798753415E12, 395.79999999999995], [1.79875338E12, 303.0], [1.798753465E12, 174.25], [1.79875342E12, 207.59999999999997], [1.798753335E12, 158.0], [1.798753385E12, 1092.5], [1.79875347E12, 177.0], [1.79875334E12, 143.0], [1.798753425E12, 328.09999999999997]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875349E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 12.0, "minX": 1.0, "maxY": 475.0, "series": [{"data": [[2.0, 12.5], [5.0, 15.0], [10.0, 12.5], [11.0, 19.0], [12.0, 12.0], [20.0, 12.5], [21.0, 15.0], [23.0, 18.0], [27.0, 18.0], [31.0, 150.0], [33.0, 20.0], [35.0, 107.0], [36.0, 30.0], [37.0, 138.0], [38.0, 47.0], [40.0, 447.0], [42.0, 39.0], [44.0, 31.5], [45.0, 92.0], [46.0, 46.5], [47.0, 71.0], [48.0, 113.0], [51.0, 57.0], [50.0, 183.0], [52.0, 73.0], [53.0, 116.0], [55.0, 75.5], [54.0, 69.0], [56.0, 55.0], [57.0, 43.0], [58.0, 58.0], [59.0, 87.0], [60.0, 59.0], [61.0, 43.0], [63.0, 71.0], [62.0, 62.0], [64.0, 66.0], [67.0, 70.0], [66.0, 62.0], [65.0, 112.5], [69.0, 77.5], [70.0, 129.5], [71.0, 81.0], [68.0, 85.0], [75.0, 118.0], [73.0, 88.0], [72.0, 62.0], [76.0, 98.5], [79.0, 245.5], [77.0, 143.0], [81.0, 263.5], [89.0, 475.0], [1.0, 39.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 89.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 12.0, "minX": 1.0, "maxY": 475.0, "series": [{"data": [[2.0, 12.5], [5.0, 15.0], [10.0, 12.0], [11.0, 19.0], [12.0, 12.0], [20.0, 12.5], [21.0, 14.0], [23.0, 18.0], [27.0, 17.0], [31.0, 150.0], [33.0, 19.0], [35.0, 107.0], [36.0, 30.0], [37.0, 138.0], [38.0, 47.0], [40.0, 447.0], [42.0, 39.0], [44.0, 31.5], [45.0, 92.0], [46.0, 46.0], [47.0, 71.0], [48.0, 113.0], [51.0, 57.0], [50.0, 183.0], [52.0, 73.0], [53.0, 116.0], [55.0, 75.5], [54.0, 69.0], [56.0, 54.5], [57.0, 43.0], [58.0, 58.0], [59.0, 87.0], [60.0, 59.0], [61.0, 43.0], [63.0, 71.0], [62.0, 62.0], [64.0, 66.0], [67.0, 70.0], [66.0, 62.0], [65.0, 112.5], [69.0, 77.0], [70.0, 129.5], [71.0, 81.0], [68.0, 85.0], [75.0, 118.0], [73.0, 88.0], [72.0, 62.0], [76.0, 98.5], [79.0, 245.5], [77.0, 143.0], [81.0, 263.5], [89.0, 475.0], [1.0, 39.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 89.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 3.4, "minX": 1.79875331E12, "maxY": 65.2, "series": [{"data": [[1.79875339E12, 61.4], [1.798753475E12, 63.4], [1.798753345E12, 61.4], [1.79875343E12, 65.2], [1.79875331E12, 3.4], [1.798753395E12, 58.0], [1.79875344E12, 64.8], [1.79875335E12, 64.0], [1.798753435E12, 60.0], [1.79875348E12, 59.6], [1.798753315E12, 17.8], [1.79875336E12, 64.0], [1.798753445E12, 63.6], [1.798753355E12, 63.8], [1.7987534E12, 62.4], [1.798753485E12, 65.2], [1.798753365E12, 55.4], [1.79875345E12, 62.4], [1.79875332E12, 34.0], [1.798753405E12, 58.6], [1.79875349E12, 11.8], [1.79875337E12, 61.2], [1.798753455E12, 54.8], [1.798753325E12, 49.8], [1.79875341E12, 64.6], [1.79875346E12, 63.4], [1.798753375E12, 59.6], [1.79875333E12, 60.0], [1.798753415E12, 62.0], [1.79875338E12, 62.8], [1.798753465E12, 62.4], [1.79875342E12, 63.4], [1.798753335E12, 62.4], [1.798753385E12, 48.2], [1.79875347E12, 63.2], [1.79875334E12, 62.0], [1.798753425E12, 60.2]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875349E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 3.4, "minX": 1.79875331E12, "maxY": 65.4, "series": [{"data": [[1.79875339E12, 59.0], [1.798753475E12, 63.6], [1.798753345E12, 61.0], [1.79875343E12, 64.0], [1.79875331E12, 3.4], [1.798753395E12, 60.8], [1.79875344E12, 65.4], [1.79875335E12, 65.0], [1.798753435E12, 60.6], [1.79875348E12, 61.0], [1.798753315E12, 17.4], [1.79875336E12, 65.2], [1.798753445E12, 63.2], [1.798753355E12, 62.6], [1.7987534E12, 61.2], [1.798753485E12, 62.8], [1.798753365E12, 55.2], [1.79875345E12, 62.6], [1.79875332E12, 34.2], [1.798753405E12, 59.0], [1.79875349E12, 14.4], [1.79875337E12, 61.4], [1.798753455E12, 53.8], [1.798753325E12, 50.0], [1.79875341E12, 61.6], [1.79875346E12, 64.0], [1.798753375E12, 59.8], [1.79875333E12, 59.4], [1.798753415E12, 63.0], [1.79875338E12, 61.8], [1.798753465E12, 60.8], [1.79875342E12, 61.4], [1.798753335E12, 62.2], [1.798753385E12, 48.8], [1.79875347E12, 63.6], [1.79875334E12, 62.0], [1.798753425E12, 65.0]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875349E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 3.4, "minX": 1.79875331E12, "maxY": 65.4, "series": [{"data": [[1.79875339E12, 59.0], [1.798753475E12, 63.6], [1.798753345E12, 61.0], [1.79875343E12, 64.0], [1.79875331E12, 3.4], [1.798753395E12, 60.8], [1.79875344E12, 65.4], [1.79875335E12, 65.0], [1.798753435E12, 60.6], [1.79875348E12, 61.0], [1.798753315E12, 17.4], [1.79875336E12, 65.2], [1.798753445E12, 63.2], [1.798753355E12, 62.6], [1.7987534E12, 61.2], [1.798753485E12, 62.8], [1.798753365E12, 55.2], [1.79875345E12, 62.6], [1.79875332E12, 34.2], [1.798753405E12, 59.0], [1.79875349E12, 14.4], [1.79875337E12, 61.4], [1.798753455E12, 53.8], [1.798753325E12, 50.0], [1.79875341E12, 61.6], [1.79875346E12, 64.0], [1.798753375E12, 59.8], [1.79875333E12, 59.4], [1.798753415E12, 63.0], [1.79875338E12, 61.8], [1.798753465E12, 60.8], [1.79875342E12, 61.4], [1.798753335E12, 62.2], [1.798753385E12, 48.8], [1.79875347E12, 63.6], [1.79875334E12, 62.0], [1.798753425E12, 65.0]], "isOverall": false, "label": "Listado de incidencias-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875349E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 3.4, "minX": 1.79875331E12, "maxY": 65.4, "series": [{"data": [[1.79875339E12, 59.0], [1.798753475E12, 63.6], [1.798753345E12, 61.0], [1.79875343E12, 64.0], [1.79875331E12, 3.4], [1.798753395E12, 60.8], [1.79875344E12, 65.4], [1.79875335E12, 65.0], [1.798753435E12, 60.6], [1.79875348E12, 61.0], [1.798753315E12, 17.4], [1.79875336E12, 65.2], [1.798753445E12, 63.2], [1.798753355E12, 62.6], [1.7987534E12, 61.2], [1.798753485E12, 62.8], [1.798753365E12, 55.2], [1.79875345E12, 62.6], [1.79875332E12, 34.2], [1.798753405E12, 59.0], [1.79875349E12, 14.4], [1.79875337E12, 61.4], [1.798753455E12, 53.8], [1.798753325E12, 50.0], [1.79875341E12, 61.6], [1.79875346E12, 64.0], [1.798753375E12, 59.8], [1.79875333E12, 59.4], [1.798753415E12, 63.0], [1.79875338E12, 61.8], [1.798753465E12, 60.8], [1.79875342E12, 61.4], [1.798753335E12, 62.2], [1.798753385E12, 48.8], [1.79875347E12, 63.6], [1.79875334E12, 62.0], [1.798753425E12, 65.0]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875349E12, "title": "Total Transactions Per Second"}},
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

