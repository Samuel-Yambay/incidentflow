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
        data: {"result": {"minY": 8.0, "minX": 0.0, "maxY": 167.0, "series": [{"data": [[0.0, 8.0], [0.1, 9.0], [0.2, 9.0], [0.3, 9.0], [0.4, 9.0], [0.5, 10.0], [0.6, 10.0], [0.7, 10.0], [0.8, 10.0], [0.9, 10.0], [1.0, 10.0], [1.1, 10.0], [1.2, 10.0], [1.3, 10.0], [1.4, 10.0], [1.5, 10.0], [1.6, 10.0], [1.7, 10.0], [1.8, 10.0], [1.9, 10.0], [2.0, 10.0], [2.1, 10.0], [2.2, 10.0], [2.3, 10.0], [2.4, 10.0], [2.5, 10.0], [2.6, 10.0], [2.7, 10.0], [2.8, 10.0], [2.9, 10.0], [3.0, 10.0], [3.1, 10.0], [3.2, 10.0], [3.3, 10.0], [3.4, 10.0], [3.5, 10.0], [3.6, 10.0], [3.7, 10.0], [3.8, 10.0], [3.9, 10.0], [4.0, 10.0], [4.1, 10.0], [4.2, 10.0], [4.3, 10.0], [4.4, 10.0], [4.5, 10.0], [4.6, 10.0], [4.7, 10.0], [4.8, 10.0], [4.9, 10.0], [5.0, 11.0], [5.1, 11.0], [5.2, 11.0], [5.3, 11.0], [5.4, 11.0], [5.5, 11.0], [5.6, 11.0], [5.7, 11.0], [5.8, 11.0], [5.9, 11.0], [6.0, 11.0], [6.1, 11.0], [6.2, 11.0], [6.3, 11.0], [6.4, 11.0], [6.5, 11.0], [6.6, 11.0], [6.7, 11.0], [6.8, 11.0], [6.9, 11.0], [7.0, 11.0], [7.1, 11.0], [7.2, 11.0], [7.3, 11.0], [7.4, 11.0], [7.5, 11.0], [7.6, 11.0], [7.7, 11.0], [7.8, 11.0], [7.9, 11.0], [8.0, 11.0], [8.1, 11.0], [8.2, 11.0], [8.3, 11.0], [8.4, 11.0], [8.5, 11.0], [8.6, 11.0], [8.7, 11.0], [8.8, 11.0], [8.9, 11.0], [9.0, 11.0], [9.1, 11.0], [9.2, 11.0], [9.3, 11.0], [9.4, 11.0], [9.5, 11.0], [9.6, 11.0], [9.7, 11.0], [9.8, 11.0], [9.9, 11.0], [10.0, 11.0], [10.1, 11.0], [10.2, 11.0], [10.3, 11.0], [10.4, 11.0], [10.5, 11.0], [10.6, 11.0], [10.7, 11.0], [10.8, 11.0], [10.9, 11.0], [11.0, 11.0], [11.1, 11.0], [11.2, 11.0], [11.3, 11.0], [11.4, 11.0], [11.5, 11.0], [11.6, 11.0], [11.7, 11.0], [11.8, 11.0], [11.9, 11.0], [12.0, 11.0], [12.1, 11.0], [12.2, 11.0], [12.3, 11.0], [12.4, 11.0], [12.5, 11.0], [12.6, 11.0], [12.7, 11.0], [12.8, 11.0], [12.9, 11.0], [13.0, 11.0], [13.1, 11.0], [13.2, 11.0], [13.3, 11.0], [13.4, 11.0], [13.5, 11.0], [13.6, 11.0], [13.7, 11.0], [13.8, 11.0], [13.9, 11.0], [14.0, 11.0], [14.1, 11.0], [14.2, 11.0], [14.3, 11.0], [14.4, 11.0], [14.5, 11.0], [14.6, 12.0], [14.7, 12.0], [14.8, 12.0], [14.9, 12.0], [15.0, 12.0], [15.1, 12.0], [15.2, 12.0], [15.3, 12.0], [15.4, 12.0], [15.5, 12.0], [15.6, 12.0], [15.7, 12.0], [15.8, 12.0], [15.9, 12.0], [16.0, 12.0], [16.1, 12.0], [16.2, 12.0], [16.3, 12.0], [16.4, 12.0], [16.5, 12.0], [16.6, 12.0], [16.7, 12.0], [16.8, 12.0], [16.9, 12.0], [17.0, 12.0], [17.1, 12.0], [17.2, 12.0], [17.3, 12.0], [17.4, 12.0], [17.5, 12.0], [17.6, 12.0], [17.7, 12.0], [17.8, 12.0], [17.9, 12.0], [18.0, 12.0], [18.1, 12.0], [18.2, 12.0], [18.3, 12.0], [18.4, 12.0], [18.5, 12.0], [18.6, 12.0], [18.7, 12.0], [18.8, 12.0], [18.9, 12.0], [19.0, 12.0], [19.1, 12.0], [19.2, 12.0], [19.3, 12.0], [19.4, 12.0], [19.5, 12.0], [19.6, 12.0], [19.7, 12.0], [19.8, 12.0], [19.9, 12.0], [20.0, 12.0], [20.1, 12.0], [20.2, 12.0], [20.3, 12.0], [20.4, 12.0], [20.5, 12.0], [20.6, 12.0], [20.7, 12.0], [20.8, 12.0], [20.9, 13.0], [21.0, 13.0], [21.1, 13.0], [21.2, 13.0], [21.3, 13.0], [21.4, 13.0], [21.5, 13.0], [21.6, 13.0], [21.7, 13.0], [21.8, 13.0], [21.9, 13.0], [22.0, 13.0], [22.1, 13.0], [22.2, 13.0], [22.3, 13.0], [22.4, 13.0], [22.5, 13.0], [22.6, 13.0], [22.7, 13.0], [22.8, 13.0], [22.9, 13.0], [23.0, 13.0], [23.1, 13.0], [23.2, 13.0], [23.3, 13.0], [23.4, 13.0], [23.5, 13.0], [23.6, 13.0], [23.7, 13.0], [23.8, 13.0], [23.9, 13.0], [24.0, 13.0], [24.1, 13.0], [24.2, 13.0], [24.3, 13.0], [24.4, 13.0], [24.5, 13.0], [24.6, 13.0], [24.7, 13.0], [24.8, 13.0], [24.9, 13.0], [25.0, 13.0], [25.1, 13.0], [25.2, 13.0], [25.3, 13.0], [25.4, 13.0], [25.5, 13.0], [25.6, 13.0], [25.7, 13.0], [25.8, 13.0], [25.9, 13.0], [26.0, 13.0], [26.1, 13.0], [26.2, 13.0], [26.3, 13.0], [26.4, 13.0], [26.5, 13.0], [26.6, 13.0], [26.7, 13.0], [26.8, 14.0], [26.9, 14.0], [27.0, 14.0], [27.1, 14.0], [27.2, 14.0], [27.3, 14.0], [27.4, 14.0], [27.5, 14.0], [27.6, 14.0], [27.7, 14.0], [27.8, 14.0], [27.9, 14.0], [28.0, 14.0], [28.1, 14.0], [28.2, 14.0], [28.3, 14.0], [28.4, 14.0], [28.5, 14.0], [28.6, 14.0], [28.7, 14.0], [28.8, 14.0], [28.9, 14.0], [29.0, 14.0], [29.1, 14.0], [29.2, 14.0], [29.3, 14.0], [29.4, 14.0], [29.5, 14.0], [29.6, 14.0], [29.7, 14.0], [29.8, 14.0], [29.9, 14.0], [30.0, 14.0], [30.1, 14.0], [30.2, 14.0], [30.3, 14.0], [30.4, 14.0], [30.5, 14.0], [30.6, 14.0], [30.7, 14.0], [30.8, 14.0], [30.9, 14.0], [31.0, 14.0], [31.1, 14.0], [31.2, 14.0], [31.3, 14.0], [31.4, 14.0], [31.5, 14.0], [31.6, 14.0], [31.7, 14.0], [31.8, 14.0], [31.9, 14.0], [32.0, 14.0], [32.1, 14.0], [32.2, 15.0], [32.3, 15.0], [32.4, 15.0], [32.5, 15.0], [32.6, 15.0], [32.7, 15.0], [32.8, 15.0], [32.9, 15.0], [33.0, 15.0], [33.1, 15.0], [33.2, 15.0], [33.3, 15.0], [33.4, 15.0], [33.5, 15.0], [33.6, 15.0], [33.7, 15.0], [33.8, 15.0], [33.9, 15.0], [34.0, 15.0], [34.1, 15.0], [34.2, 15.0], [34.3, 15.0], [34.4, 15.0], [34.5, 15.0], [34.6, 15.0], [34.7, 15.0], [34.8, 15.0], [34.9, 15.0], [35.0, 15.0], [35.1, 15.0], [35.2, 15.0], [35.3, 15.0], [35.4, 15.0], [35.5, 15.0], [35.6, 15.0], [35.7, 15.0], [35.8, 15.0], [35.9, 15.0], [36.0, 15.0], [36.1, 15.0], [36.2, 15.0], [36.3, 15.0], [36.4, 15.0], [36.5, 15.0], [36.6, 15.0], [36.7, 15.0], [36.8, 16.0], [36.9, 16.0], [37.0, 16.0], [37.1, 16.0], [37.2, 16.0], [37.3, 16.0], [37.4, 16.0], [37.5, 16.0], [37.6, 16.0], [37.7, 16.0], [37.8, 16.0], [37.9, 16.0], [38.0, 16.0], [38.1, 16.0], [38.2, 16.0], [38.3, 16.0], [38.4, 16.0], [38.5, 16.0], [38.6, 16.0], [38.7, 16.0], [38.8, 16.0], [38.9, 16.0], [39.0, 16.0], [39.1, 16.0], [39.2, 16.0], [39.3, 16.0], [39.4, 16.0], [39.5, 16.0], [39.6, 16.0], [39.7, 16.0], [39.8, 16.0], [39.9, 16.0], [40.0, 16.0], [40.1, 16.0], [40.2, 16.0], [40.3, 16.0], [40.4, 16.0], [40.5, 16.0], [40.6, 16.0], [40.7, 16.0], [40.8, 16.0], [40.9, 17.0], [41.0, 17.0], [41.1, 17.0], [41.2, 17.0], [41.3, 17.0], [41.4, 17.0], [41.5, 17.0], [41.6, 17.0], [41.7, 17.0], [41.8, 17.0], [41.9, 17.0], [42.0, 17.0], [42.1, 17.0], [42.2, 17.0], [42.3, 17.0], [42.4, 17.0], [42.5, 17.0], [42.6, 17.0], [42.7, 17.0], [42.8, 17.0], [42.9, 17.0], [43.0, 17.0], [43.1, 17.0], [43.2, 17.0], [43.3, 17.0], [43.4, 17.0], [43.5, 17.0], [43.6, 17.0], [43.7, 17.0], [43.8, 17.0], [43.9, 17.0], [44.0, 17.0], [44.1, 17.0], [44.2, 17.0], [44.3, 17.0], [44.4, 17.0], [44.5, 17.0], [44.6, 17.0], [44.7, 17.0], [44.8, 18.0], [44.9, 18.0], [45.0, 18.0], [45.1, 18.0], [45.2, 18.0], [45.3, 18.0], [45.4, 18.0], [45.5, 18.0], [45.6, 18.0], [45.7, 18.0], [45.8, 18.0], [45.9, 18.0], [46.0, 18.0], [46.1, 18.0], [46.2, 18.0], [46.3, 18.0], [46.4, 18.0], [46.5, 18.0], [46.6, 18.0], [46.7, 18.0], [46.8, 18.0], [46.9, 18.0], [47.0, 18.0], [47.1, 18.0], [47.2, 18.0], [47.3, 18.0], [47.4, 18.0], [47.5, 18.0], [47.6, 18.0], [47.7, 19.0], [47.8, 19.0], [47.9, 19.0], [48.0, 19.0], [48.1, 19.0], [48.2, 19.0], [48.3, 19.0], [48.4, 19.0], [48.5, 19.0], [48.6, 19.0], [48.7, 19.0], [48.8, 19.0], [48.9, 19.0], [49.0, 19.0], [49.1, 19.0], [49.2, 19.0], [49.3, 19.0], [49.4, 19.0], [49.5, 19.0], [49.6, 19.0], [49.7, 19.0], [49.8, 19.0], [49.9, 19.0], [50.0, 19.0], [50.1, 19.0], [50.2, 19.0], [50.3, 19.0], [50.4, 19.0], [50.5, 19.0], [50.6, 19.0], [50.7, 19.0], [50.8, 19.0], [50.9, 20.0], [51.0, 20.0], [51.1, 20.0], [51.2, 20.0], [51.3, 20.0], [51.4, 20.0], [51.5, 20.0], [51.6, 20.0], [51.7, 20.0], [51.8, 20.0], [51.9, 20.0], [52.0, 20.0], [52.1, 20.0], [52.2, 20.0], [52.3, 20.0], [52.4, 20.0], [52.5, 20.0], [52.6, 20.0], [52.7, 20.0], [52.8, 20.0], [52.9, 20.0], [53.0, 20.0], [53.1, 20.0], [53.2, 20.0], [53.3, 20.0], [53.4, 20.0], [53.5, 20.0], [53.6, 20.0], [53.7, 20.0], [53.8, 20.0], [53.9, 20.0], [54.0, 21.0], [54.1, 21.0], [54.2, 21.0], [54.3, 21.0], [54.4, 21.0], [54.5, 21.0], [54.6, 21.0], [54.7, 21.0], [54.8, 21.0], [54.9, 21.0], [55.0, 21.0], [55.1, 21.0], [55.2, 21.0], [55.3, 21.0], [55.4, 21.0], [55.5, 21.0], [55.6, 21.0], [55.7, 21.0], [55.8, 21.0], [55.9, 21.0], [56.0, 21.0], [56.1, 21.0], [56.2, 22.0], [56.3, 22.0], [56.4, 22.0], [56.5, 22.0], [56.6, 22.0], [56.7, 22.0], [56.8, 22.0], [56.9, 22.0], [57.0, 22.0], [57.1, 22.0], [57.2, 22.0], [57.3, 22.0], [57.4, 22.0], [57.5, 22.0], [57.6, 22.0], [57.7, 22.0], [57.8, 22.0], [57.9, 22.0], [58.0, 22.0], [58.1, 22.0], [58.2, 22.0], [58.3, 22.0], [58.4, 22.0], [58.5, 22.0], [58.6, 22.0], [58.7, 23.0], [58.8, 23.0], [58.9, 23.0], [59.0, 23.0], [59.1, 23.0], [59.2, 23.0], [59.3, 23.0], [59.4, 23.0], [59.5, 23.0], [59.6, 23.0], [59.7, 23.0], [59.8, 23.0], [59.9, 23.0], [60.0, 23.0], [60.1, 23.0], [60.2, 23.0], [60.3, 23.0], [60.4, 23.0], [60.5, 23.0], [60.6, 23.0], [60.7, 23.0], [60.8, 24.0], [60.9, 24.0], [61.0, 24.0], [61.1, 24.0], [61.2, 24.0], [61.3, 24.0], [61.4, 24.0], [61.5, 24.0], [61.6, 24.0], [61.7, 24.0], [61.8, 24.0], [61.9, 24.0], [62.0, 24.0], [62.1, 24.0], [62.2, 24.0], [62.3, 24.0], [62.4, 24.0], [62.5, 24.0], [62.6, 24.0], [62.7, 24.0], [62.8, 25.0], [62.9, 25.0], [63.0, 25.0], [63.1, 25.0], [63.2, 25.0], [63.3, 25.0], [63.4, 25.0], [63.5, 25.0], [63.6, 25.0], [63.7, 25.0], [63.8, 25.0], [63.9, 25.0], [64.0, 25.0], [64.1, 25.0], [64.2, 25.0], [64.3, 25.0], [64.4, 25.0], [64.5, 25.0], [64.6, 26.0], [64.7, 26.0], [64.8, 26.0], [64.9, 26.0], [65.0, 26.0], [65.1, 26.0], [65.2, 26.0], [65.3, 26.0], [65.4, 26.0], [65.5, 26.0], [65.6, 26.0], [65.7, 26.0], [65.8, 26.0], [65.9, 26.0], [66.0, 26.0], [66.1, 26.0], [66.2, 26.0], [66.3, 26.0], [66.4, 26.0], [66.5, 26.0], [66.6, 27.0], [66.7, 27.0], [66.8, 27.0], [66.9, 27.0], [67.0, 27.0], [67.1, 27.0], [67.2, 27.0], [67.3, 27.0], [67.4, 27.0], [67.5, 27.0], [67.6, 27.0], [67.7, 27.0], [67.8, 27.0], [67.9, 27.0], [68.0, 27.0], [68.1, 28.0], [68.2, 28.0], [68.3, 28.0], [68.4, 28.0], [68.5, 28.0], [68.6, 28.0], [68.7, 28.0], [68.8, 28.0], [68.9, 28.0], [69.0, 28.0], [69.1, 28.0], [69.2, 28.0], [69.3, 28.0], [69.4, 28.0], [69.5, 28.0], [69.6, 28.0], [69.7, 29.0], [69.8, 29.0], [69.9, 29.0], [70.0, 29.0], [70.1, 29.0], [70.2, 29.0], [70.3, 29.0], [70.4, 29.0], [70.5, 29.0], [70.6, 29.0], [70.7, 29.0], [70.8, 29.0], [70.9, 29.0], [71.0, 29.0], [71.1, 29.0], [71.2, 30.0], [71.3, 30.0], [71.4, 30.0], [71.5, 30.0], [71.6, 30.0], [71.7, 30.0], [71.8, 30.0], [71.9, 30.0], [72.0, 30.0], [72.1, 30.0], [72.2, 30.0], [72.3, 30.0], [72.4, 30.0], [72.5, 30.0], [72.6, 30.0], [72.7, 31.0], [72.8, 31.0], [72.9, 31.0], [73.0, 31.0], [73.1, 31.0], [73.2, 31.0], [73.3, 31.0], [73.4, 31.0], [73.5, 31.0], [73.6, 31.0], [73.7, 31.0], [73.8, 31.0], [73.9, 32.0], [74.0, 32.0], [74.1, 32.0], [74.2, 32.0], [74.3, 32.0], [74.4, 32.0], [74.5, 32.0], [74.6, 32.0], [74.7, 32.0], [74.8, 32.0], [74.9, 32.0], [75.0, 32.0], [75.1, 32.0], [75.2, 32.0], [75.3, 32.0], [75.4, 33.0], [75.5, 33.0], [75.6, 33.0], [75.7, 33.0], [75.8, 33.0], [75.9, 33.0], [76.0, 33.0], [76.1, 33.0], [76.2, 33.0], [76.3, 33.0], [76.4, 33.0], [76.5, 33.0], [76.6, 33.0], [76.7, 33.0], [76.8, 34.0], [76.9, 34.0], [77.0, 34.0], [77.1, 34.0], [77.2, 34.0], [77.3, 34.0], [77.4, 34.0], [77.5, 34.0], [77.6, 34.0], [77.7, 34.0], [77.8, 34.0], [77.9, 35.0], [78.0, 35.0], [78.1, 35.0], [78.2, 35.0], [78.3, 35.0], [78.4, 35.0], [78.5, 35.0], [78.6, 35.0], [78.7, 35.0], [78.8, 35.0], [78.9, 35.0], [79.0, 35.0], [79.1, 35.0], [79.2, 36.0], [79.3, 36.0], [79.4, 36.0], [79.5, 36.0], [79.6, 36.0], [79.7, 36.0], [79.8, 36.0], [79.9, 36.0], [80.0, 36.0], [80.1, 36.0], [80.2, 36.0], [80.3, 36.0], [80.4, 36.0], [80.5, 36.0], [80.6, 37.0], [80.7, 37.0], [80.8, 37.0], [80.9, 37.0], [81.0, 37.0], [81.1, 37.0], [81.2, 37.0], [81.3, 37.0], [81.4, 37.0], [81.5, 37.0], [81.6, 37.0], [81.7, 37.0], [81.8, 37.0], [81.9, 38.0], [82.0, 38.0], [82.1, 38.0], [82.2, 38.0], [82.3, 38.0], [82.4, 38.0], [82.5, 38.0], [82.6, 38.0], [82.7, 38.0], [82.8, 38.0], [82.9, 38.0], [83.0, 38.0], [83.1, 38.0], [83.2, 39.0], [83.3, 39.0], [83.4, 39.0], [83.5, 39.0], [83.6, 39.0], [83.7, 39.0], [83.8, 39.0], [83.9, 39.0], [84.0, 39.0], [84.1, 39.0], [84.2, 39.0], [84.3, 39.0], [84.4, 39.0], [84.5, 39.0], [84.6, 40.0], [84.7, 40.0], [84.8, 40.0], [84.9, 40.0], [85.0, 40.0], [85.1, 40.0], [85.2, 40.0], [85.3, 40.0], [85.4, 40.0], [85.5, 40.0], [85.6, 40.0], [85.7, 40.0], [85.8, 40.0], [85.9, 40.0], [86.0, 41.0], [86.1, 41.0], [86.2, 41.0], [86.3, 41.0], [86.4, 41.0], [86.5, 41.0], [86.6, 41.0], [86.7, 41.0], [86.8, 41.0], [86.9, 42.0], [87.0, 42.0], [87.1, 42.0], [87.2, 42.0], [87.3, 42.0], [87.4, 42.0], [87.5, 42.0], [87.6, 42.0], [87.7, 42.0], [87.8, 42.0], [87.9, 42.0], [88.0, 43.0], [88.1, 43.0], [88.2, 43.0], [88.3, 43.0], [88.4, 43.0], [88.5, 43.0], [88.6, 43.0], [88.7, 43.0], [88.8, 43.0], [88.9, 44.0], [89.0, 44.0], [89.1, 44.0], [89.2, 44.0], [89.3, 44.0], [89.4, 44.0], [89.5, 44.0], [89.6, 44.0], [89.7, 45.0], [89.8, 45.0], [89.9, 45.0], [90.0, 45.0], [90.1, 45.0], [90.2, 45.0], [90.3, 45.0], [90.4, 45.0], [90.5, 46.0], [90.6, 46.0], [90.7, 46.0], [90.8, 46.0], [90.9, 46.0], [91.0, 47.0], [91.1, 47.0], [91.2, 47.0], [91.3, 47.0], [91.4, 47.0], [91.5, 47.0], [91.6, 47.0], [91.7, 48.0], [91.8, 48.0], [91.9, 48.0], [92.0, 48.0], [92.1, 48.0], [92.2, 48.0], [92.3, 49.0], [92.4, 49.0], [92.5, 49.0], [92.6, 49.0], [92.7, 50.0], [92.8, 50.0], [92.9, 50.0], [93.0, 50.0], [93.1, 50.0], [93.2, 51.0], [93.3, 51.0], [93.4, 51.0], [93.5, 52.0], [93.6, 52.0], [93.7, 52.0], [93.8, 53.0], [93.9, 53.0], [94.0, 53.0], [94.1, 53.0], [94.2, 54.0], [94.3, 54.0], [94.4, 54.0], [94.5, 55.0], [94.6, 55.0], [94.7, 55.0], [94.8, 55.0], [94.9, 56.0], [95.0, 56.0], [95.1, 57.0], [95.2, 57.0], [95.3, 58.0], [95.4, 58.0], [95.5, 59.0], [95.6, 59.0], [95.7, 60.0], [95.8, 60.0], [95.9, 61.0], [96.0, 61.0], [96.1, 61.0], [96.2, 62.0], [96.3, 62.0], [96.4, 62.0], [96.5, 63.0], [96.6, 64.0], [96.7, 65.0], [96.8, 66.0], [96.9, 67.0], [97.0, 68.0], [97.1, 68.0], [97.2, 69.0], [97.3, 70.0], [97.4, 71.0], [97.5, 72.0], [97.6, 72.0], [97.7, 73.0], [97.8, 74.0], [97.9, 77.0], [98.0, 78.0], [98.1, 80.0], [98.2, 80.0], [98.3, 81.0], [98.4, 84.0], [98.5, 87.0], [98.6, 90.0], [98.7, 92.0], [98.8, 95.0], [98.9, 98.0], [99.0, 99.0], [99.1, 104.0], [99.2, 111.0], [99.3, 119.0], [99.4, 121.0], [99.5, 125.0], [99.6, 127.0], [99.7, 129.0], [99.8, 137.0], [99.9, 150.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 44.0, "minX": 0.0, "maxY": 4403.0, "series": [{"data": [[0.0, 4403.0], [100.0, 44.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4447.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1.500ms"], [2, "Requests having \nresponse time > 1.500ms"], [3, "Requests in error"]], "maxY": 4447.0, "series": [{"data": [[0.0, 4447.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1.500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1.500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 4.9E-324, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 4.5, "minX": 1.798752795E12, "maxY": 40.0, "series": [{"data": [[1.798752835E12, 40.0], [1.79875288E12, 40.0], [1.798752965E12, 40.0], [1.798752875E12, 40.0], [1.79875292E12, 40.0], [1.7987528E12, 12.303030303030305], [1.798752885E12, 40.0], [1.79875297E12, 40.0], [1.798752795E12, 4.5], [1.79875284E12, 40.0], [1.798752925E12, 40.0], [1.798752805E12, 22.272727272727273], [1.79875289E12, 40.0], [1.798752975E12, 21.651162790697672], [1.798752845E12, 40.0], [1.79875293E12, 40.0], [1.79875281E12, 32.12371134020619], [1.798752895E12, 40.0], [1.79875285E12, 40.0], [1.798752935E12, 40.0], [1.7987529E12, 40.0], [1.798752815E12, 39.48000000000001], [1.79875294E12, 40.0], [1.798752855E12, 40.0], [1.79875282E12, 40.0], [1.798752905E12, 40.0], [1.79875286E12, 40.0], [1.798752945E12, 40.0], [1.798752825E12, 40.0], [1.79875291E12, 40.0], [1.798752865E12, 40.0], [1.79875295E12, 40.0], [1.79875283E12, 40.0], [1.798752915E12, 40.0], [1.79875296E12, 40.0], [1.79875287E12, 40.0], [1.798752955E12, 40.0]], "isOverall": false, "label": "Usuarios consultando", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.798752975E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 12.428571428571429, "minX": 1.0, "maxY": 50.0, "series": [{"data": [[32.0, 19.23076923076923], [33.0, 17.125], [2.0, 41.0], [34.0, 25.4], [35.0, 18.0], [36.0, 25.25], [37.0, 19.058823529411764], [38.0, 28.7], [39.0, 29.000000000000004], [40.0, 25.501077844311357], [3.0, 50.0], [4.0, 28.5], [5.0, 27.5], [6.0, 43.0], [7.0, 37.0], [8.0, 22.2], [9.0, 27.333333333333336], [10.0, 37.0], [11.0, 18.5], [12.0, 24.5], [13.0, 18.25], [14.0, 16.25], [15.0, 20.666666666666668], [16.0, 17.2], [1.0, 50.0], [17.0, 23.285714285714285], [18.0, 12.428571428571429], [19.0, 21.57142857142857], [20.0, 23.25], [21.0, 22.0], [22.0, 16.75], [23.0, 25.583333333333332], [24.0, 14.4], [25.0, 20.142857142857142], [26.0, 18.846153846153847], [27.0, 17.625], [28.0, 14.571428571428571], [29.0, 29.4], [30.0, 26.571428571428573], [31.0, 17.571428571428573]], "isOverall": false, "label": "Listado de incidencias", "isController": false}, {"data": [[39.15156285136053, 25.288733977962664]], "isOverall": false, "label": "Listado de incidencias-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 40.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 156.4, "minX": 1.798752795E12, "maxY": 260380.2, "series": [{"data": [[1.798752835E12, 260265.2], [1.79875288E12, 255349.4], [1.798752965E12, 260380.2], [1.798752875E12, 254286.8], [1.79875292E12, 249527.0], [1.7987528E12, 62783.2], [1.798752885E12, 251119.2], [1.79875297E12, 252859.0], [1.798752795E12, 3390.8], [1.79875284E12, 249261.4], [1.798752925E12, 252599.6], [1.798752805E12, 125596.4], [1.79875289E12, 250942.8], [1.798752975E12, 84385.6], [1.798752845E12, 250403.2], [1.79875293E12, 255244.8], [1.79875281E12, 189821.6], [1.798752895E12, 249521.0], [1.79875285E12, 256855.0], [1.798752935E12, 256256.2], [1.7987529E12, 259544.8], [1.798752815E12, 239430.2], [1.79875294E12, 245195.6], [1.798752855E12, 237635.4], [1.79875282E12, 258604.6], [1.798752905E12, 244423.4], [1.79875286E12, 257002.6], [1.798752945E12, 258574.2], [1.798752825E12, 248570.2], [1.79875291E12, 250874.6], [1.798752865E12, 257761.6], [1.79875295E12, 258543.0], [1.79875283E12, 256155.2], [1.798752915E12, 259492.6], [1.79875296E12, 254359.2], [1.79875287E12, 251934.0], [1.798752955E12, 251868.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.798752835E12, 10929.6], [1.79875288E12, 10682.2], [1.798752965E12, 10921.4], [1.798752875E12, 10529.2], [1.79875292E12, 10531.4], [1.7987528E12, 2646.0], [1.798752885E12, 10614.0], [1.79875297E12, 10696.4], [1.798752795E12, 156.4], [1.79875284E12, 10291.0], [1.798752925E12, 10449.0], [1.798752805E12, 5298.8], [1.79875289E12, 10369.8], [1.798752975E12, 3451.2], [1.798752845E12, 10685.0], [1.79875293E12, 10690.2], [1.79875281E12, 7799.8], [1.798752895E12, 10518.2], [1.79875285E12, 10526.8], [1.798752935E12, 10849.8], [1.7987529E12, 10767.6], [1.798752815E12, 10037.4], [1.79875294E12, 10205.4], [1.798752855E12, 9968.2], [1.79875282E12, 10847.8], [1.798752905E12, 10278.0], [1.79875286E12, 10762.4], [1.798752945E12, 10847.8], [1.798752825E12, 10375.4], [1.79875291E12, 10381.0], [1.798752865E12, 10691.4], [1.79875295E12, 10602.8], [1.79875283E12, 10598.2], [1.798752915E12, 10755.6], [1.79875296E12, 10525.6], [1.79875287E12, 10529.0], [1.798752955E12, 10535.4]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.798752975E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 12.0, "minX": 1.798752795E12, "maxY": 35.81395348837209, "series": [{"data": [[1.798752835E12, 25.948529411764714], [1.79875288E12, 22.796992481203002], [1.798752965E12, 25.727941176470587], [1.798752875E12, 26.00000000000001], [1.79875292E12, 21.274809160305328], [1.7987528E12, 16.121212121212125], [1.798752885E12, 20.75], [1.79875297E12, 32.88721804511278], [1.798752795E12, 12.0], [1.79875284E12, 29.921875000000004], [1.798752925E12, 25.330769230769228], [1.798752805E12, 18.96969696969697], [1.79875289E12, 24.170542635658904], [1.798752975E12, 35.81395348837209], [1.798752845E12, 27.015037593984964], [1.79875293E12, 19.8045112781955], [1.79875281E12, 20.494845360824748], [1.798752895E12, 22.358778625954205], [1.79875285E12, 23.038167938931295], [1.798752935E12, 34.377777777777794], [1.7987529E12, 26.671641791044774], [1.798752815E12, 20.864000000000004], [1.79875294E12, 26.0236220472441], [1.798752855E12, 26.806451612903214], [1.79875282E12, 22.133333333333344], [1.798752905E12, 25.742187500000004], [1.79875286E12, 20.664179104477622], [1.798752945E12, 24.237037037037037], [1.798752825E12, 33.573643410852696], [1.79875291E12, 32.085271317829445], [1.798752865E12, 27.42857142857143], [1.79875295E12, 20.22727272727273], [1.79875283E12, 22.818181818181817], [1.798752915E12, 29.55970149253732], [1.79875296E12, 22.7175572519084], [1.79875287E12, 27.717557251908396], [1.798752955E12, 24.412213740458025]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.798752975E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 12.0, "minX": 1.798752795E12, "maxY": 35.767441860465105, "series": [{"data": [[1.798752835E12, 25.8970588235294], [1.79875288E12, 22.766917293233085], [1.798752965E12, 25.68382352941176], [1.798752875E12, 25.97709923664121], [1.79875292E12, 21.236641221374036], [1.7987528E12, 16.06060606060606], [1.798752885E12, 20.71969696969696], [1.79875297E12, 32.86466165413533], [1.798752795E12, 12.0], [1.79875284E12, 29.828125000000018], [1.798752925E12, 25.32307692307693], [1.798752805E12, 18.848484848484844], [1.79875289E12, 24.131782945736433], [1.798752975E12, 35.767441860465105], [1.798752845E12, 26.932330827067677], [1.79875293E12, 19.78947368421052], [1.79875281E12, 20.360824742268036], [1.798752895E12, 22.320610687022906], [1.79875285E12, 22.999999999999993], [1.798752935E12, 34.32592592592594], [1.7987529E12, 26.65671641791045], [1.798752815E12, 20.808000000000007], [1.79875294E12, 26.007874015748015], [1.798752855E12, 26.74193548387097], [1.79875282E12, 22.07407407407408], [1.798752905E12, 25.726562499999986], [1.79875286E12, 20.63432835820895], [1.798752945E12, 24.22962962962962], [1.798752825E12, 33.51162790697676], [1.79875291E12, 32.05426356589145], [1.798752865E12, 27.360902255639107], [1.79875295E12, 20.189393939393938], [1.79875283E12, 22.749999999999993], [1.798752915E12, 29.514925373134325], [1.79875296E12, 22.69465648854962], [1.79875287E12, 27.64885496183206], [1.798752955E12, 24.38167938931298]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.798752975E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.798752795E12, "maxY": 0.20610687022900767, "series": [{"data": [[1.798752835E12, 0.0], [1.79875288E12, 0.0], [1.798752965E12, 0.0], [1.798752875E12, 0.04580152671755726], [1.79875292E12, 0.14503816793893134], [1.7987528E12, 0.0], [1.798752885E12, 0.0], [1.79875297E12, 0.0], [1.798752795E12, 0.0], [1.79875284E12, 0.0], [1.798752925E12, 0.1307692307692308], [1.798752805E12, 0.0], [1.79875289E12, 0.0], [1.798752975E12, 0.0], [1.798752845E12, 0.0], [1.79875293E12, 0.0977443609022556], [1.79875281E12, 0.0], [1.798752895E12, 0.0], [1.79875285E12, 0.0], [1.798752935E12, 0.09629629629629637], [1.7987529E12, 0.0], [1.798752815E12, 0.0], [1.79875294E12, 0.0], [1.798752855E12, 0.08870967741935484], [1.79875282E12, 0.0], [1.798752905E12, 0.0], [1.79875286E12, 0.13432835820895528], [1.798752945E12, 0.0], [1.798752825E12, 0.0], [1.79875291E12, 0.0], [1.798752865E12, 0.13533834586466176], [1.79875295E12, 0.0], [1.79875283E12, 0.0], [1.798752915E12, 0.07462686567164178], [1.79875296E12, 0.0], [1.79875287E12, 0.20610687022900767], [1.798752955E12, 0.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.798752975E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 8.0, "minX": 1.798752795E12, "maxY": 167.0, "series": [{"data": [[1.798752835E12, 73.0], [1.79875288E12, 62.0], [1.798752965E12, 72.0], [1.798752875E12, 134.0], [1.79875292E12, 53.0], [1.7987528E12, 42.0], [1.798752885E12, 46.0], [1.79875297E12, 128.0], [1.798752795E12, 12.0], [1.79875284E12, 127.0], [1.798752925E12, 90.0], [1.798752805E12, 44.0], [1.79875289E12, 104.0], [1.798752975E12, 70.0], [1.798752845E12, 89.0], [1.79875293E12, 52.0], [1.79875281E12, 58.0], [1.798752895E12, 91.0], [1.79875285E12, 58.0], [1.798752935E12, 150.0], [1.7987529E12, 69.0], [1.798752815E12, 65.0], [1.79875294E12, 74.0], [1.798752855E12, 80.0], [1.79875282E12, 97.0], [1.798752905E12, 129.0], [1.79875286E12, 49.0], [1.798752945E12, 56.0], [1.798752825E12, 141.0], [1.79875291E12, 167.0], [1.798752865E12, 72.0], [1.79875295E12, 60.0], [1.79875283E12, 86.0], [1.798752915E12, 135.0], [1.79875296E12, 79.0], [1.79875287E12, 86.0], [1.798752955E12, 94.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.798752835E12, 9.0], [1.79875288E12, 10.0], [1.798752965E12, 10.0], [1.798752875E12, 10.0], [1.79875292E12, 10.0], [1.7987528E12, 11.0], [1.798752885E12, 10.0], [1.79875297E12, 9.0], [1.798752795E12, 12.0], [1.79875284E12, 10.0], [1.798752925E12, 10.0], [1.798752805E12, 10.0], [1.79875289E12, 9.0], [1.798752975E12, 11.0], [1.798752845E12, 10.0], [1.79875293E12, 10.0], [1.79875281E12, 9.0], [1.798752895E12, 9.0], [1.79875285E12, 10.0], [1.798752935E12, 8.0], [1.7987529E12, 10.0], [1.798752815E12, 9.0], [1.79875294E12, 9.0], [1.798752855E12, 10.0], [1.79875282E12, 9.0], [1.798752905E12, 9.0], [1.79875286E12, 9.0], [1.798752945E12, 10.0], [1.798752825E12, 8.0], [1.79875291E12, 9.0], [1.798752865E12, 10.0], [1.79875295E12, 10.0], [1.79875283E12, 9.0], [1.798752915E12, 9.0], [1.79875296E12, 10.0], [1.79875287E12, 10.0], [1.798752955E12, 10.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.798752835E12, 47.0], [1.79875288E12, 41.20000000000002], [1.798752965E12, 49.3], [1.798752875E12, 49.599999999999994], [1.79875292E12, 37.8], [1.7987528E12, 23.6], [1.798752885E12, 37.7], [1.79875297E12, 75.80000000000003], [1.798752795E12, 12.0], [1.79875284E12, 62.0], [1.798752925E12, 47.60000000000002], [1.798752805E12, 32.800000000000026], [1.79875289E12, 48.0], [1.798752975E12, 60.800000000000004], [1.798752845E12, 49.60000000000001], [1.79875293E12, 34.60000000000001], [1.79875281E12, 37.400000000000006], [1.798752895E12, 41.8], [1.79875285E12, 42.0], [1.798752935E12, 65.60000000000002], [1.7987529E12, 51.0], [1.798752815E12, 36.80000000000001], [1.79875294E12, 47.2], [1.798752855E12, 49.0], [1.79875282E12, 42.20000000000002], [1.798752905E12, 40.20000000000002], [1.79875286E12, 38.0], [1.798752945E12, 43.400000000000006], [1.798752825E12, 78.0], [1.79875291E12, 60.0], [1.798752865E12, 49.0], [1.79875295E12, 36.7], [1.79875283E12, 40.0], [1.798752915E12, 54.5], [1.79875296E12, 41.8], [1.79875287E12, 49.0], [1.798752955E12, 44.599999999999994]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.798752835E12, 70.77999999999997], [1.79875288E12, 58.93999999999997], [1.798752965E12, 68.29999999999995], [1.798752875E12, 131.76000000000005], [1.79875292E12, 52.68000000000001], [1.7987528E12, 42.0], [1.798752885E12, 45.339999999999975], [1.79875297E12, 126.97999999999999], [1.798752795E12, 12.0], [1.79875284E12, 123.51999999999992], [1.798752925E12, 87.20999999999998], [1.798752805E12, 44.0], [1.79875289E12, 101.89999999999992], [1.798752975E12, 70.0], [1.798752845E12, 84.91999999999996], [1.79875293E12, 50.97999999999999], [1.79875281E12, 58.0], [1.798752895E12, 87.48000000000008], [1.79875285E12, 58.0], [1.798752935E12, 146.03999999999985], [1.7987529E12, 69.0], [1.798752815E12, 64.47999999999999], [1.79875294E12, 70.35999999999999], [1.798752855E12, 79.5], [1.79875282E12, 90.87999999999977], [1.798752905E12, 129.0], [1.79875286E12, 48.30000000000001], [1.798752945E12, 55.27999999999997], [1.798752825E12, 131.99999999999966], [1.79875291E12, 165.49999999999994], [1.798752865E12, 70.97999999999999], [1.79875295E12, 58.34999999999994], [1.79875283E12, 83.3599999999999], [1.798752915E12, 133.25000000000003], [1.79875296E12, 75.80000000000007], [1.79875287E12, 84.08000000000004], [1.798752955E12, 89.5200000000001]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.798752835E12, 23.5], [1.79875288E12, 19.0], [1.798752965E12, 20.0], [1.798752875E12, 18.0], [1.79875292E12, 17.0], [1.7987528E12, 13.0], [1.798752885E12, 17.0], [1.79875297E12, 25.0], [1.798752795E12, 12.0], [1.79875284E12, 21.0], [1.798752925E12, 20.0], [1.798752805E12, 16.0], [1.79875289E12, 17.0], [1.798752975E12, 33.0], [1.798752845E12, 22.0], [1.79875293E12, 17.0], [1.79875281E12, 15.0], [1.798752895E12, 17.0], [1.79875285E12, 19.0], [1.798752935E12, 24.0], [1.7987529E12, 20.5], [1.798752815E12, 16.0], [1.79875294E12, 21.0], [1.798752855E12, 21.5], [1.79875282E12, 16.0], [1.798752905E12, 18.0], [1.79875286E12, 18.0], [1.798752945E12, 20.0], [1.798752825E12, 23.0], [1.79875291E12, 22.0], [1.798752865E12, 23.0], [1.79875295E12, 16.0], [1.79875283E12, 18.0], [1.798752915E12, 21.0], [1.79875296E12, 18.0], [1.79875287E12, 22.0], [1.798752955E12, 20.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.798752835E12, 60.150000000000006], [1.79875288E12, 46.3], [1.798752965E12, 59.150000000000006], [1.798752875E12, 62.19999999999993], [1.79875292E12, 43.39999999999999], [1.7987528E12, 39.89999999999999], [1.798752885E12, 41.349999999999994], [1.79875297E12, 94.3], [1.798752795E12, 12.0], [1.79875284E12, 93.19999999999999], [1.798752925E12, 59.89999999999998], [1.798752805E12, 39.0], [1.79875289E12, 66.5], [1.798752975E12, 63.599999999999994], [1.798752845E12, 63.499999999999986], [1.79875293E12, 39.599999999999994], [1.79875281E12, 47.29999999999998], [1.798752895E12, 47.39999999999999], [1.79875285E12, 45.79999999999998], [1.798752935E12, 122.19999999999999], [1.7987529E12, 59.25], [1.798752815E12, 42.69999999999999], [1.79875294E12, 54.0], [1.798752855E12, 67.25], [1.79875282E12, 54.19999999999999], [1.798752905E12, 71.1499999999999], [1.79875286E12, 41.0], [1.798752945E12, 46.19999999999999], [1.798752825E12, 94.0], [1.79875291E12, 125.5], [1.798752865E12, 56.499999999999986], [1.79875295E12, 40.04999999999998], [1.79875283E12, 46.44999999999996], [1.798752915E12, 103.75], [1.79875296E12, 58.0], [1.79875287E12, 60.39999999999999], [1.798752955E12, 48.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.798752975E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 12.0, "minX": 1.0, "maxY": 24.0, "series": [{"data": [[32.0, 18.0], [33.0, 19.0], [34.0, 24.0], [4.0, 12.5], [5.0, 12.0], [7.0, 13.5], [10.0, 18.0], [11.0, 14.0], [12.0, 13.5], [13.0, 20.0], [1.0, 12.0], [16.0, 16.0], [18.0, 24.0], [19.0, 19.0], [20.0, 20.0], [21.0, 18.0], [22.0, 20.5], [23.0, 17.0], [24.0, 20.0], [25.0, 19.0], [26.0, 20.0], [27.0, 20.0], [28.0, 18.0], [29.0, 19.0], [30.0, 20.0], [31.0, 23.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 34.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 12.0, "minX": 1.0, "maxY": 24.0, "series": [{"data": [[32.0, 18.0], [33.0, 19.0], [34.0, 24.0], [4.0, 12.5], [5.0, 12.0], [7.0, 13.5], [10.0, 18.0], [11.0, 14.0], [12.0, 13.0], [13.0, 20.0], [1.0, 12.0], [16.0, 16.0], [18.0, 24.0], [19.0, 19.0], [20.0, 20.0], [21.0, 18.0], [22.0, 20.5], [23.0, 17.0], [24.0, 20.0], [25.0, 19.0], [26.0, 20.0], [27.0, 20.0], [28.0, 18.0], [29.0, 19.0], [30.0, 20.0], [31.0, 23.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 34.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.798752795E12, "maxY": 27.6, "series": [{"data": [[1.798752835E12, 27.0], [1.79875288E12, 26.8], [1.798752965E12, 26.6], [1.798752875E12, 26.2], [1.79875292E12, 26.4], [1.7987528E12, 6.6], [1.798752885E12, 26.4], [1.79875297E12, 26.4], [1.798752795E12, 0.4], [1.79875284E12, 25.6], [1.798752925E12, 26.0], [1.798752805E12, 13.2], [1.79875289E12, 25.8], [1.798752975E12, 8.6], [1.798752845E12, 26.6], [1.79875293E12, 26.6], [1.79875281E12, 19.4], [1.798752895E12, 26.0], [1.79875285E12, 26.2], [1.798752935E12, 26.8], [1.7987529E12, 26.8], [1.798752815E12, 25.4], [1.79875294E12, 25.6], [1.798752855E12, 24.8], [1.79875282E12, 27.2], [1.798752905E12, 25.6], [1.79875286E12, 27.6], [1.798752945E12, 26.8], [1.798752825E12, 25.6], [1.79875291E12, 26.0], [1.798752865E12, 25.8], [1.79875295E12, 26.4], [1.79875283E12, 26.2], [1.798752915E12, 26.6], [1.79875296E12, 27.0], [1.79875287E12, 26.2], [1.798752955E12, 26.2]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.798752975E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.798752795E12, "maxY": 27.2, "series": [{"data": [[1.798752835E12, 27.2], [1.79875288E12, 26.6], [1.798752965E12, 27.2], [1.798752875E12, 26.2], [1.79875292E12, 26.2], [1.7987528E12, 6.6], [1.798752885E12, 26.4], [1.79875297E12, 26.6], [1.798752795E12, 0.4], [1.79875284E12, 25.6], [1.798752925E12, 26.0], [1.798752805E12, 13.2], [1.79875289E12, 25.8], [1.798752975E12, 8.6], [1.798752845E12, 26.6], [1.79875293E12, 26.6], [1.79875281E12, 19.4], [1.798752895E12, 26.2], [1.79875285E12, 26.2], [1.798752935E12, 27.0], [1.7987529E12, 26.8], [1.798752815E12, 25.0], [1.79875294E12, 25.4], [1.798752855E12, 24.8], [1.79875282E12, 27.0], [1.798752905E12, 25.6], [1.79875286E12, 26.8], [1.798752945E12, 27.0], [1.798752825E12, 25.8], [1.79875291E12, 25.8], [1.798752865E12, 26.6], [1.79875295E12, 26.4], [1.79875283E12, 26.4], [1.798752915E12, 26.8], [1.79875296E12, 26.2], [1.79875287E12, 26.2], [1.798752955E12, 26.2]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.798752975E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.798752795E12, "maxY": 27.2, "series": [{"data": [[1.798752835E12, 27.2], [1.79875288E12, 26.6], [1.798752965E12, 27.2], [1.798752875E12, 26.2], [1.79875292E12, 26.2], [1.7987528E12, 6.6], [1.798752885E12, 26.4], [1.79875297E12, 26.6], [1.798752795E12, 0.4], [1.79875284E12, 25.6], [1.798752925E12, 26.0], [1.798752805E12, 13.2], [1.79875289E12, 25.8], [1.798752975E12, 8.6], [1.798752845E12, 26.6], [1.79875293E12, 26.6], [1.79875281E12, 19.4], [1.798752895E12, 26.2], [1.79875285E12, 26.2], [1.798752935E12, 27.0], [1.7987529E12, 26.8], [1.798752815E12, 25.0], [1.79875294E12, 25.4], [1.798752855E12, 24.8], [1.79875282E12, 27.0], [1.798752905E12, 25.6], [1.79875286E12, 26.8], [1.798752945E12, 27.0], [1.798752825E12, 25.8], [1.79875291E12, 25.8], [1.798752865E12, 26.6], [1.79875295E12, 26.4], [1.79875283E12, 26.4], [1.798752915E12, 26.8], [1.79875296E12, 26.2], [1.79875287E12, 26.2], [1.798752955E12, 26.2]], "isOverall": false, "label": "Listado de incidencias-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.798752975E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.4, "minX": 1.798752795E12, "maxY": 27.2, "series": [{"data": [[1.798752835E12, 27.2], [1.79875288E12, 26.6], [1.798752965E12, 27.2], [1.798752875E12, 26.2], [1.79875292E12, 26.2], [1.7987528E12, 6.6], [1.798752885E12, 26.4], [1.79875297E12, 26.6], [1.798752795E12, 0.4], [1.79875284E12, 25.6], [1.798752925E12, 26.0], [1.798752805E12, 13.2], [1.79875289E12, 25.8], [1.798752975E12, 8.6], [1.798752845E12, 26.6], [1.79875293E12, 26.6], [1.79875281E12, 19.4], [1.798752895E12, 26.2], [1.79875285E12, 26.2], [1.798752935E12, 27.0], [1.7987529E12, 26.8], [1.798752815E12, 25.0], [1.79875294E12, 25.4], [1.798752855E12, 24.8], [1.79875282E12, 27.0], [1.798752905E12, 25.6], [1.79875286E12, 26.8], [1.798752945E12, 27.0], [1.798752825E12, 25.8], [1.79875291E12, 25.8], [1.798752865E12, 26.6], [1.79875295E12, 26.4], [1.79875283E12, 26.4], [1.798752915E12, 26.8], [1.79875296E12, 26.2], [1.79875287E12, 26.2], [1.798752955E12, 26.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.798752975E12, "title": "Total Transactions Per Second"}},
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

