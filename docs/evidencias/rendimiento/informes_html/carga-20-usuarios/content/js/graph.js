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
        data: {"result": {"minY": 9.0, "minX": 0.0, "maxY": 113.0, "series": [{"data": [[0.0, 9.0], [0.1, 9.0], [0.2, 9.0], [0.3, 10.0], [0.4, 10.0], [0.5, 10.0], [0.6, 10.0], [0.7, 10.0], [0.8, 10.0], [0.9, 10.0], [1.0, 10.0], [1.1, 10.0], [1.2, 10.0], [1.3, 10.0], [1.4, 10.0], [1.5, 10.0], [1.6, 10.0], [1.7, 10.0], [1.8, 10.0], [1.9, 10.0], [2.0, 10.0], [2.1, 10.0], [2.2, 10.0], [2.3, 10.0], [2.4, 10.0], [2.5, 10.0], [2.6, 10.0], [2.7, 10.0], [2.8, 10.0], [2.9, 10.0], [3.0, 11.0], [3.1, 11.0], [3.2, 11.0], [3.3, 11.0], [3.4, 11.0], [3.5, 11.0], [3.6, 11.0], [3.7, 11.0], [3.8, 11.0], [3.9, 11.0], [4.0, 11.0], [4.1, 11.0], [4.2, 11.0], [4.3, 11.0], [4.4, 11.0], [4.5, 11.0], [4.6, 11.0], [4.7, 11.0], [4.8, 11.0], [4.9, 11.0], [5.0, 11.0], [5.1, 11.0], [5.2, 11.0], [5.3, 11.0], [5.4, 11.0], [5.5, 11.0], [5.6, 11.0], [5.7, 11.0], [5.8, 11.0], [5.9, 11.0], [6.0, 11.0], [6.1, 11.0], [6.2, 11.0], [6.3, 11.0], [6.4, 11.0], [6.5, 11.0], [6.6, 11.0], [6.7, 11.0], [6.8, 11.0], [6.9, 11.0], [7.0, 11.0], [7.1, 11.0], [7.2, 11.0], [7.3, 11.0], [7.4, 11.0], [7.5, 11.0], [7.6, 11.0], [7.7, 11.0], [7.8, 11.0], [7.9, 11.0], [8.0, 11.0], [8.1, 11.0], [8.2, 11.0], [8.3, 11.0], [8.4, 11.0], [8.5, 11.0], [8.6, 11.0], [8.7, 11.0], [8.8, 11.0], [8.9, 11.0], [9.0, 11.0], [9.1, 11.0], [9.2, 11.0], [9.3, 11.0], [9.4, 11.0], [9.5, 11.0], [9.6, 11.0], [9.7, 11.0], [9.8, 11.0], [9.9, 11.0], [10.0, 11.0], [10.1, 11.0], [10.2, 11.0], [10.3, 11.0], [10.4, 11.0], [10.5, 11.0], [10.6, 11.0], [10.7, 11.0], [10.8, 11.0], [10.9, 12.0], [11.0, 12.0], [11.1, 12.0], [11.2, 12.0], [11.3, 12.0], [11.4, 12.0], [11.5, 12.0], [11.6, 12.0], [11.7, 12.0], [11.8, 12.0], [11.9, 12.0], [12.0, 12.0], [12.1, 12.0], [12.2, 12.0], [12.3, 12.0], [12.4, 12.0], [12.5, 12.0], [12.6, 12.0], [12.7, 12.0], [12.8, 12.0], [12.9, 12.0], [13.0, 12.0], [13.1, 12.0], [13.2, 12.0], [13.3, 12.0], [13.4, 12.0], [13.5, 12.0], [13.6, 12.0], [13.7, 12.0], [13.8, 12.0], [13.9, 12.0], [14.0, 12.0], [14.1, 12.0], [14.2, 12.0], [14.3, 12.0], [14.4, 12.0], [14.5, 12.0], [14.6, 12.0], [14.7, 12.0], [14.8, 12.0], [14.9, 12.0], [15.0, 12.0], [15.1, 12.0], [15.2, 12.0], [15.3, 12.0], [15.4, 12.0], [15.5, 12.0], [15.6, 12.0], [15.7, 12.0], [15.8, 12.0], [15.9, 12.0], [16.0, 12.0], [16.1, 12.0], [16.2, 12.0], [16.3, 12.0], [16.4, 12.0], [16.5, 12.0], [16.6, 12.0], [16.7, 12.0], [16.8, 12.0], [16.9, 12.0], [17.0, 12.0], [17.1, 12.0], [17.2, 12.0], [17.3, 12.0], [17.4, 12.0], [17.5, 12.0], [17.6, 12.0], [17.7, 12.0], [17.8, 12.0], [17.9, 12.0], [18.0, 12.0], [18.1, 12.0], [18.2, 12.0], [18.3, 12.0], [18.4, 12.0], [18.5, 12.0], [18.6, 12.0], [18.7, 12.0], [18.8, 12.0], [18.9, 12.0], [19.0, 12.0], [19.1, 12.0], [19.2, 12.0], [19.3, 12.0], [19.4, 13.0], [19.5, 13.0], [19.6, 13.0], [19.7, 13.0], [19.8, 13.0], [19.9, 13.0], [20.0, 13.0], [20.1, 13.0], [20.2, 13.0], [20.3, 13.0], [20.4, 13.0], [20.5, 13.0], [20.6, 13.0], [20.7, 13.0], [20.8, 13.0], [20.9, 13.0], [21.0, 13.0], [21.1, 13.0], [21.2, 13.0], [21.3, 13.0], [21.4, 13.0], [21.5, 13.0], [21.6, 13.0], [21.7, 13.0], [21.8, 13.0], [21.9, 13.0], [22.0, 13.0], [22.1, 13.0], [22.2, 13.0], [22.3, 13.0], [22.4, 13.0], [22.5, 13.0], [22.6, 13.0], [22.7, 13.0], [22.8, 13.0], [22.9, 13.0], [23.0, 13.0], [23.1, 13.0], [23.2, 13.0], [23.3, 13.0], [23.4, 13.0], [23.5, 13.0], [23.6, 13.0], [23.7, 13.0], [23.8, 13.0], [23.9, 13.0], [24.0, 13.0], [24.1, 13.0], [24.2, 13.0], [24.3, 13.0], [24.4, 13.0], [24.5, 13.0], [24.6, 13.0], [24.7, 13.0], [24.8, 13.0], [24.9, 13.0], [25.0, 13.0], [25.1, 13.0], [25.2, 13.0], [25.3, 13.0], [25.4, 13.0], [25.5, 13.0], [25.6, 13.0], [25.7, 13.0], [25.8, 13.0], [25.9, 13.0], [26.0, 13.0], [26.1, 13.0], [26.2, 13.0], [26.3, 13.0], [26.4, 13.0], [26.5, 13.0], [26.6, 13.0], [26.7, 13.0], [26.8, 13.0], [26.9, 13.0], [27.0, 13.0], [27.1, 13.0], [27.2, 13.0], [27.3, 13.0], [27.4, 13.0], [27.5, 13.0], [27.6, 14.0], [27.7, 14.0], [27.8, 14.0], [27.9, 14.0], [28.0, 14.0], [28.1, 14.0], [28.2, 14.0], [28.3, 14.0], [28.4, 14.0], [28.5, 14.0], [28.6, 14.0], [28.7, 14.0], [28.8, 14.0], [28.9, 14.0], [29.0, 14.0], [29.1, 14.0], [29.2, 14.0], [29.3, 14.0], [29.4, 14.0], [29.5, 14.0], [29.6, 14.0], [29.7, 14.0], [29.8, 14.0], [29.9, 14.0], [30.0, 14.0], [30.1, 14.0], [30.2, 14.0], [30.3, 14.0], [30.4, 14.0], [30.5, 14.0], [30.6, 14.0], [30.7, 14.0], [30.8, 14.0], [30.9, 14.0], [31.0, 14.0], [31.1, 14.0], [31.2, 14.0], [31.3, 14.0], [31.4, 14.0], [31.5, 14.0], [31.6, 14.0], [31.7, 14.0], [31.8, 14.0], [31.9, 14.0], [32.0, 14.0], [32.1, 14.0], [32.2, 14.0], [32.3, 14.0], [32.4, 14.0], [32.5, 14.0], [32.6, 14.0], [32.7, 14.0], [32.8, 14.0], [32.9, 14.0], [33.0, 14.0], [33.1, 14.0], [33.2, 14.0], [33.3, 14.0], [33.4, 14.0], [33.5, 14.0], [33.6, 14.0], [33.7, 14.0], [33.8, 14.0], [33.9, 14.0], [34.0, 14.0], [34.1, 14.0], [34.2, 14.0], [34.3, 14.0], [34.4, 14.0], [34.5, 14.0], [34.6, 15.0], [34.7, 15.0], [34.8, 15.0], [34.9, 15.0], [35.0, 15.0], [35.1, 15.0], [35.2, 15.0], [35.3, 15.0], [35.4, 15.0], [35.5, 15.0], [35.6, 15.0], [35.7, 15.0], [35.8, 15.0], [35.9, 15.0], [36.0, 15.0], [36.1, 15.0], [36.2, 15.0], [36.3, 15.0], [36.4, 15.0], [36.5, 15.0], [36.6, 15.0], [36.7, 15.0], [36.8, 15.0], [36.9, 15.0], [37.0, 15.0], [37.1, 15.0], [37.2, 15.0], [37.3, 15.0], [37.4, 15.0], [37.5, 15.0], [37.6, 15.0], [37.7, 15.0], [37.8, 15.0], [37.9, 15.0], [38.0, 15.0], [38.1, 15.0], [38.2, 15.0], [38.3, 15.0], [38.4, 15.0], [38.5, 15.0], [38.6, 15.0], [38.7, 15.0], [38.8, 15.0], [38.9, 15.0], [39.0, 15.0], [39.1, 15.0], [39.2, 15.0], [39.3, 15.0], [39.4, 15.0], [39.5, 15.0], [39.6, 15.0], [39.7, 15.0], [39.8, 15.0], [39.9, 15.0], [40.0, 15.0], [40.1, 15.0], [40.2, 16.0], [40.3, 16.0], [40.4, 16.0], [40.5, 16.0], [40.6, 16.0], [40.7, 16.0], [40.8, 16.0], [40.9, 16.0], [41.0, 16.0], [41.1, 16.0], [41.2, 16.0], [41.3, 16.0], [41.4, 16.0], [41.5, 16.0], [41.6, 16.0], [41.7, 16.0], [41.8, 16.0], [41.9, 16.0], [42.0, 16.0], [42.1, 16.0], [42.2, 16.0], [42.3, 16.0], [42.4, 16.0], [42.5, 16.0], [42.6, 16.0], [42.7, 16.0], [42.8, 16.0], [42.9, 16.0], [43.0, 16.0], [43.1, 16.0], [43.2, 16.0], [43.3, 16.0], [43.4, 16.0], [43.5, 16.0], [43.6, 16.0], [43.7, 16.0], [43.8, 16.0], [43.9, 16.0], [44.0, 16.0], [44.1, 16.0], [44.2, 16.0], [44.3, 16.0], [44.4, 16.0], [44.5, 16.0], [44.6, 16.0], [44.7, 17.0], [44.8, 17.0], [44.9, 17.0], [45.0, 17.0], [45.1, 17.0], [45.2, 17.0], [45.3, 17.0], [45.4, 17.0], [45.5, 17.0], [45.6, 17.0], [45.7, 17.0], [45.8, 17.0], [45.9, 17.0], [46.0, 17.0], [46.1, 17.0], [46.2, 17.0], [46.3, 17.0], [46.4, 17.0], [46.5, 17.0], [46.6, 17.0], [46.7, 17.0], [46.8, 17.0], [46.9, 17.0], [47.0, 17.0], [47.1, 17.0], [47.2, 17.0], [47.3, 17.0], [47.4, 17.0], [47.5, 17.0], [47.6, 17.0], [47.7, 17.0], [47.8, 17.0], [47.9, 17.0], [48.0, 17.0], [48.1, 17.0], [48.2, 17.0], [48.3, 17.0], [48.4, 17.0], [48.5, 17.0], [48.6, 17.0], [48.7, 17.0], [48.8, 17.0], [48.9, 17.0], [49.0, 17.0], [49.1, 17.0], [49.2, 17.0], [49.3, 17.0], [49.4, 17.0], [49.5, 18.0], [49.6, 18.0], [49.7, 18.0], [49.8, 18.0], [49.9, 18.0], [50.0, 18.0], [50.1, 18.0], [50.2, 18.0], [50.3, 18.0], [50.4, 18.0], [50.5, 18.0], [50.6, 18.0], [50.7, 18.0], [50.8, 18.0], [50.9, 18.0], [51.0, 18.0], [51.1, 18.0], [51.2, 18.0], [51.3, 18.0], [51.4, 18.0], [51.5, 18.0], [51.6, 18.0], [51.7, 18.0], [51.8, 18.0], [51.9, 18.0], [52.0, 18.0], [52.1, 18.0], [52.2, 18.0], [52.3, 18.0], [52.4, 18.0], [52.5, 18.0], [52.6, 18.0], [52.7, 18.0], [52.8, 18.0], [52.9, 18.0], [53.0, 18.0], [53.1, 18.0], [53.2, 18.0], [53.3, 18.0], [53.4, 18.0], [53.5, 18.0], [53.6, 18.0], [53.7, 18.0], [53.8, 18.0], [53.9, 18.0], [54.0, 18.0], [54.1, 18.0], [54.2, 19.0], [54.3, 19.0], [54.4, 19.0], [54.5, 19.0], [54.6, 19.0], [54.7, 19.0], [54.8, 19.0], [54.9, 19.0], [55.0, 19.0], [55.1, 19.0], [55.2, 19.0], [55.3, 19.0], [55.4, 19.0], [55.5, 19.0], [55.6, 19.0], [55.7, 19.0], [55.8, 19.0], [55.9, 19.0], [56.0, 19.0], [56.1, 19.0], [56.2, 19.0], [56.3, 19.0], [56.4, 19.0], [56.5, 19.0], [56.6, 19.0], [56.7, 19.0], [56.8, 19.0], [56.9, 19.0], [57.0, 19.0], [57.1, 19.0], [57.2, 19.0], [57.3, 19.0], [57.4, 19.0], [57.5, 19.0], [57.6, 19.0], [57.7, 19.0], [57.8, 20.0], [57.9, 20.0], [58.0, 20.0], [58.1, 20.0], [58.2, 20.0], [58.3, 20.0], [58.4, 20.0], [58.5, 20.0], [58.6, 20.0], [58.7, 20.0], [58.8, 20.0], [58.9, 20.0], [59.0, 20.0], [59.1, 20.0], [59.2, 20.0], [59.3, 20.0], [59.4, 20.0], [59.5, 20.0], [59.6, 20.0], [59.7, 20.0], [59.8, 20.0], [59.9, 20.0], [60.0, 20.0], [60.1, 20.0], [60.2, 20.0], [60.3, 20.0], [60.4, 20.0], [60.5, 20.0], [60.6, 20.0], [60.7, 20.0], [60.8, 21.0], [60.9, 21.0], [61.0, 21.0], [61.1, 21.0], [61.2, 21.0], [61.3, 21.0], [61.4, 21.0], [61.5, 21.0], [61.6, 21.0], [61.7, 21.0], [61.8, 21.0], [61.9, 21.0], [62.0, 21.0], [62.1, 21.0], [62.2, 21.0], [62.3, 21.0], [62.4, 21.0], [62.5, 21.0], [62.6, 21.0], [62.7, 21.0], [62.8, 21.0], [62.9, 21.0], [63.0, 21.0], [63.1, 21.0], [63.2, 22.0], [63.3, 22.0], [63.4, 22.0], [63.5, 22.0], [63.6, 22.0], [63.7, 22.0], [63.8, 22.0], [63.9, 22.0], [64.0, 22.0], [64.1, 22.0], [64.2, 22.0], [64.3, 22.0], [64.4, 22.0], [64.5, 22.0], [64.6, 22.0], [64.7, 22.0], [64.8, 22.0], [64.9, 22.0], [65.0, 22.0], [65.1, 22.0], [65.2, 22.0], [65.3, 23.0], [65.4, 23.0], [65.5, 23.0], [65.6, 23.0], [65.7, 23.0], [65.8, 23.0], [65.9, 23.0], [66.0, 23.0], [66.1, 23.0], [66.2, 23.0], [66.3, 23.0], [66.4, 23.0], [66.5, 23.0], [66.6, 23.0], [66.7, 23.0], [66.8, 23.0], [66.9, 23.0], [67.0, 23.0], [67.1, 23.0], [67.2, 23.0], [67.3, 24.0], [67.4, 24.0], [67.5, 24.0], [67.6, 24.0], [67.7, 24.0], [67.8, 24.0], [67.9, 24.0], [68.0, 24.0], [68.1, 24.0], [68.2, 24.0], [68.3, 24.0], [68.4, 24.0], [68.5, 24.0], [68.6, 24.0], [68.7, 24.0], [68.8, 24.0], [68.9, 24.0], [69.0, 24.0], [69.1, 24.0], [69.2, 24.0], [69.3, 24.0], [69.4, 24.0], [69.5, 25.0], [69.6, 25.0], [69.7, 25.0], [69.8, 25.0], [69.9, 25.0], [70.0, 25.0], [70.1, 25.0], [70.2, 25.0], [70.3, 25.0], [70.4, 25.0], [70.5, 25.0], [70.6, 25.0], [70.7, 25.0], [70.8, 25.0], [70.9, 25.0], [71.0, 26.0], [71.1, 26.0], [71.2, 26.0], [71.3, 26.0], [71.4, 26.0], [71.5, 26.0], [71.6, 26.0], [71.7, 26.0], [71.8, 26.0], [71.9, 26.0], [72.0, 26.0], [72.1, 26.0], [72.2, 26.0], [72.3, 26.0], [72.4, 26.0], [72.5, 26.0], [72.6, 27.0], [72.7, 27.0], [72.8, 27.0], [72.9, 27.0], [73.0, 27.0], [73.1, 27.0], [73.2, 27.0], [73.3, 27.0], [73.4, 27.0], [73.5, 27.0], [73.6, 27.0], [73.7, 27.0], [73.8, 27.0], [73.9, 27.0], [74.0, 28.0], [74.1, 28.0], [74.2, 28.0], [74.3, 28.0], [74.4, 28.0], [74.5, 28.0], [74.6, 28.0], [74.7, 28.0], [74.8, 28.0], [74.9, 28.0], [75.0, 28.0], [75.1, 28.0], [75.2, 28.0], [75.3, 28.0], [75.4, 28.0], [75.5, 28.0], [75.6, 28.0], [75.7, 28.0], [75.8, 28.0], [75.9, 29.0], [76.0, 29.0], [76.1, 29.0], [76.2, 29.0], [76.3, 29.0], [76.4, 29.0], [76.5, 29.0], [76.6, 29.0], [76.7, 29.0], [76.8, 29.0], [76.9, 29.0], [77.0, 29.0], [77.1, 29.0], [77.2, 29.0], [77.3, 29.0], [77.4, 29.0], [77.5, 29.0], [77.6, 30.0], [77.7, 30.0], [77.8, 30.0], [77.9, 30.0], [78.0, 30.0], [78.1, 30.0], [78.2, 30.0], [78.3, 30.0], [78.4, 31.0], [78.5, 31.0], [78.6, 31.0], [78.7, 31.0], [78.8, 31.0], [78.9, 31.0], [79.0, 31.0], [79.1, 32.0], [79.2, 32.0], [79.3, 32.0], [79.4, 32.0], [79.5, 32.0], [79.6, 32.0], [79.7, 32.0], [79.8, 32.0], [79.9, 32.0], [80.0, 32.0], [80.1, 32.0], [80.2, 32.0], [80.3, 32.0], [80.4, 32.0], [80.5, 32.0], [80.6, 32.0], [80.7, 33.0], [80.8, 33.0], [80.9, 33.0], [81.0, 33.0], [81.1, 33.0], [81.2, 33.0], [81.3, 33.0], [81.4, 33.0], [81.5, 33.0], [81.6, 33.0], [81.7, 33.0], [81.8, 34.0], [81.9, 34.0], [82.0, 34.0], [82.1, 34.0], [82.2, 34.0], [82.3, 34.0], [82.4, 34.0], [82.5, 34.0], [82.6, 34.0], [82.7, 34.0], [82.8, 34.0], [82.9, 34.0], [83.0, 35.0], [83.1, 35.0], [83.2, 35.0], [83.3, 35.0], [83.4, 35.0], [83.5, 35.0], [83.6, 35.0], [83.7, 35.0], [83.8, 35.0], [83.9, 35.0], [84.0, 35.0], [84.1, 35.0], [84.2, 36.0], [84.3, 36.0], [84.4, 36.0], [84.5, 36.0], [84.6, 36.0], [84.7, 36.0], [84.8, 36.0], [84.9, 36.0], [85.0, 36.0], [85.1, 36.0], [85.2, 36.0], [85.3, 36.0], [85.4, 36.0], [85.5, 37.0], [85.6, 37.0], [85.7, 37.0], [85.8, 37.0], [85.9, 37.0], [86.0, 37.0], [86.1, 37.0], [86.2, 37.0], [86.3, 37.0], [86.4, 37.0], [86.5, 38.0], [86.6, 38.0], [86.7, 38.0], [86.8, 38.0], [86.9, 38.0], [87.0, 38.0], [87.1, 38.0], [87.2, 38.0], [87.3, 38.0], [87.4, 38.0], [87.5, 38.0], [87.6, 38.0], [87.7, 38.0], [87.8, 38.0], [87.9, 39.0], [88.0, 39.0], [88.1, 39.0], [88.2, 39.0], [88.3, 39.0], [88.4, 39.0], [88.5, 39.0], [88.6, 39.0], [88.7, 39.0], [88.8, 39.0], [88.9, 39.0], [89.0, 39.0], [89.1, 40.0], [89.2, 40.0], [89.3, 40.0], [89.4, 40.0], [89.5, 40.0], [89.6, 40.0], [89.7, 40.0], [89.8, 40.0], [89.9, 40.0], [90.0, 40.0], [90.1, 40.0], [90.2, 41.0], [90.3, 41.0], [90.4, 41.0], [90.5, 41.0], [90.6, 41.0], [90.7, 41.0], [90.8, 41.0], [90.9, 42.0], [91.0, 42.0], [91.1, 42.0], [91.2, 42.0], [91.3, 42.0], [91.4, 42.0], [91.5, 42.0], [91.6, 42.0], [91.7, 43.0], [91.8, 43.0], [91.9, 43.0], [92.0, 43.0], [92.1, 43.0], [92.2, 43.0], [92.3, 43.0], [92.4, 43.0], [92.5, 44.0], [92.6, 44.0], [92.7, 44.0], [92.8, 45.0], [92.9, 45.0], [93.0, 45.0], [93.1, 45.0], [93.2, 46.0], [93.3, 46.0], [93.4, 46.0], [93.5, 46.0], [93.6, 47.0], [93.7, 47.0], [93.8, 47.0], [93.9, 47.0], [94.0, 47.0], [94.1, 47.0], [94.2, 48.0], [94.3, 48.0], [94.4, 48.0], [94.5, 48.0], [94.6, 48.0], [94.7, 49.0], [94.8, 49.0], [94.9, 49.0], [95.0, 49.0], [95.1, 50.0], [95.2, 50.0], [95.3, 50.0], [95.4, 50.0], [95.5, 50.0], [95.6, 51.0], [95.7, 51.0], [95.8, 51.0], [95.9, 51.0], [96.0, 51.0], [96.1, 51.0], [96.2, 51.0], [96.3, 52.0], [96.4, 52.0], [96.5, 53.0], [96.6, 53.0], [96.7, 53.0], [96.8, 55.0], [96.9, 55.0], [97.0, 56.0], [97.1, 56.0], [97.2, 56.0], [97.3, 57.0], [97.4, 58.0], [97.5, 58.0], [97.6, 59.0], [97.7, 60.0], [97.8, 61.0], [97.9, 62.0], [98.0, 64.0], [98.1, 64.0], [98.2, 66.0], [98.3, 67.0], [98.4, 67.0], [98.5, 68.0], [98.6, 70.0], [98.7, 71.0], [98.8, 73.0], [98.9, 74.0], [99.0, 75.0], [99.1, 78.0], [99.2, 80.0], [99.3, 83.0], [99.4, 87.0], [99.5, 88.0], [99.6, 98.0], [99.7, 100.0], [99.8, 104.0], [99.9, 107.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 7.0, "minX": 0.0, "maxY": 2222.0, "series": [{"data": [[0.0, 2222.0], [100.0, 7.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2229.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1.500ms"], [2, "Requests having \nresponse time > 1.500ms"], [3, "Requests in error"]], "maxY": 2229.0, "series": [{"data": [[0.0, 2229.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1.500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1.500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 4.9E-324, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 3.5, "minX": 1.79875228E12, "maxY": 20.0, "series": [{"data": [[1.79875236E12, 20.0], [1.798752315E12, 20.0], [1.79875232E12, 20.0], [1.798752405E12, 20.0], [1.79875245E12, 20.0], [1.79875231E12, 20.0], [1.798752395E12, 20.0], [1.7987524E12, 20.0], [1.798752355E12, 20.0], [1.798752455E12, 18.611940298507463], [1.79875239E12, 20.0], [1.798752305E12, 20.0], [1.79875246E12, 3.5], [1.79875235E12, 20.0], [1.798752435E12, 20.0], [1.7987523E12, 20.0], [1.798752385E12, 20.0], [1.79875243E12, 20.0], [1.798752345E12, 20.0], [1.798752295E12, 17.68421052631579], [1.79875238E12, 20.0], [1.79875234E12, 20.0], [1.798752425E12, 20.0], [1.79875229E12, 12.47368421052631], [1.798752375E12, 20.0], [1.798752335E12, 20.0], [1.79875242E12, 20.0], [1.79875237E12, 20.0], [1.798752285E12, 7.80952380952381], [1.79875233E12, 20.0], [1.798752415E12, 20.0], [1.79875244E12, 20.0], [1.79875228E12, 4.0], [1.798752365E12, 20.0], [1.79875241E12, 20.0], [1.798752325E12, 20.0], [1.798752445E12, 20.0]], "isOverall": false, "label": "Usuarios consultando", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875246E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 12.0, "minX": 1.0, "maxY": 39.0, "series": [{"data": [[8.0, 14.4], [2.0, 16.0], [9.0, 14.11111111111111], [10.0, 16.666666666666668], [11.0, 13.571428571428571], [3.0, 39.0], [12.0, 24.727272727272727], [13.0, 17.428571428571427], [14.0, 16.72727272727273], [15.0, 20.09090909090909], [4.0, 18.666666666666668], [16.0, 24.428571428571427], [1.0, 12.0], [17.0, 17.545454545454547], [18.0, 19.384615384615383], [19.0, 19.11764705882353], [5.0, 18.0], [20.0, 22.927446300716], [6.0, 25.6], [7.0, 22.25]], "isOverall": false, "label": "Listado de incidencias", "isController": false}, {"data": [[19.58277254374158, 22.700762673844785]], "isOverall": false, "label": "Listado de incidencias-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 20.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 319.8, "minX": 1.79875228E12, "maxY": 139742.8, "series": [{"data": [[1.79875236E12, 124723.0], [1.798752315E12, 127219.2], [1.79875232E12, 120509.2], [1.798752405E12, 129758.8], [1.79875245E12, 122260.6], [1.79875231E12, 132152.4], [1.798752395E12, 124003.8], [1.7987524E12, 131310.6], [1.798752355E12, 122184.4], [1.798752455E12, 127184.0], [1.79875239E12, 120389.2], [1.798752305E12, 125587.8], [1.79875246E12, 15055.6], [1.79875235E12, 126371.0], [1.798752435E12, 126395.6], [1.7987523E12, 120552.0], [1.798752385E12, 134818.0], [1.79875243E12, 127139.8], [1.798752345E12, 139742.8], [1.798752295E12, 110487.2], [1.79875238E12, 122931.2], [1.79875234E12, 119617.0], [1.798752425E12, 123899.0], [1.79875229E12, 73667.8], [1.798752375E12, 118876.4], [1.798752335E12, 129672.0], [1.79875242E12, 132168.6], [1.79875237E12, 120557.6], [1.798752285E12, 40131.2], [1.79875233E12, 121532.4], [1.798752415E12, 125586.6], [1.79875244E12, 120635.0], [1.79875228E12, 6719.8], [1.798752365E12, 128886.2], [1.79875241E12, 129721.6], [1.798752325E12, 133828.2], [1.798752445E12, 134658.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79875236E12, 5134.2], [1.798752315E12, 5384.0], [1.79875232E12, 5062.8], [1.798752405E12, 5376.8], [1.79875245E12, 5138.4], [1.79875231E12, 5375.4], [1.798752395E12, 5207.8], [1.7987524E12, 5463.8], [1.798752355E12, 5137.8], [1.798752455E12, 5386.2], [1.79875239E12, 5065.4], [1.798752305E12, 5293.8], [1.79875246E12, 478.0], [1.79875235E12, 5219.6], [1.798752435E12, 5210.4], [1.7987523E12, 5053.4], [1.798752385E12, 5619.8], [1.79875243E12, 5389.4], [1.798752345E12, 5861.4], [1.798752295E12, 4577.0], [1.79875238E12, 5060.4], [1.79875234E12, 4896.4], [1.798752425E12, 5215.8], [1.79875229E12, 3042.2], [1.798752375E12, 4977.6], [1.798752335E12, 5380.0], [1.79875242E12, 5374.2], [1.79875237E12, 5046.0], [1.798752285E12, 1685.6], [1.79875233E12, 5208.4], [1.798752415E12, 5298.6], [1.79875244E12, 5054.4], [1.79875228E12, 319.8], [1.798752365E12, 5471.4], [1.79875241E12, 5380.4], [1.798752325E12, 5461.6], [1.798752445E12, 5619.8]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875246E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 14.333333333333334, "minX": 1.79875228E12, "maxY": 32.75, "series": [{"data": [[1.79875236E12, 23.312499999999996], [1.798752315E12, 20.52238805970149], [1.79875232E12, 22.31746031746032], [1.798752405E12, 25.059701492537318], [1.79875245E12, 22.828125000000004], [1.79875231E12, 22.223880597014933], [1.798752395E12, 22.276923076923083], [1.7987524E12, 28.32352941176471], [1.798752355E12, 31.609374999999993], [1.798752455E12, 19.074626865671643], [1.79875239E12, 17.682539682539687], [1.798752305E12, 18.96969696969697], [1.79875246E12, 14.333333333333334], [1.79875235E12, 19.76923076923077], [1.798752435E12, 21.47692307692307], [1.7987523E12, 24.9047619047619], [1.798752385E12, 21.457142857142863], [1.79875243E12, 23.56716417910448], [1.798752345E12, 28.657534246575338], [1.798752295E12, 20.96491228070176], [1.79875238E12, 19.603174603174605], [1.79875234E12, 23.52459016393443], [1.798752425E12, 24.461538461538453], [1.79875229E12, 18.605263157894736], [1.798752375E12, 18.193548387096776], [1.798752335E12, 27.910447761194032], [1.79875242E12, 23.477611940298505], [1.79875237E12, 20.52380952380953], [1.798752285E12, 19.19047619047619], [1.79875233E12, 23.2923076923077], [1.798752415E12, 24.787878787878793], [1.79875244E12, 19.74603174603175], [1.79875228E12, 32.75], [1.798752365E12, 21.014705882352946], [1.79875241E12, 21.746268656716417], [1.798752325E12, 26.294117647058815], [1.798752445E12, 21.71428571428571]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875246E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 14.333333333333334, "minX": 1.79875228E12, "maxY": 32.5, "series": [{"data": [[1.79875236E12, 23.234375], [1.798752315E12, 20.447761194029848], [1.79875232E12, 22.190476190476186], [1.798752405E12, 25.014925373134336], [1.79875245E12, 22.781249999999996], [1.79875231E12, 22.164179104477615], [1.798752395E12, 22.215384615384615], [1.7987524E12, 28.26470588235294], [1.798752355E12, 31.531249999999993], [1.798752455E12, 19.059701492537314], [1.79875239E12, 17.682539682539687], [1.798752305E12, 18.89393939393939], [1.79875246E12, 14.333333333333334], [1.79875235E12, 19.723076923076917], [1.798752435E12, 21.461538461538463], [1.7987523E12, 24.793650793650794], [1.798752385E12, 21.4], [1.79875243E12, 23.52238805970149], [1.798752345E12, 28.57534246575342], [1.798752295E12, 20.929824561403507], [1.79875238E12, 19.58730158730158], [1.79875234E12, 23.491803278688515], [1.798752425E12, 24.4], [1.79875229E12, 18.526315789473692], [1.798752375E12, 18.09677419354839], [1.798752335E12, 27.835820895522392], [1.79875242E12, 23.402985074626862], [1.79875237E12, 20.476190476190474], [1.798752285E12, 19.142857142857142], [1.79875233E12, 23.261538461538457], [1.798752415E12, 24.757575757575758], [1.79875244E12, 19.730158730158738], [1.79875228E12, 32.5], [1.798752365E12, 20.95588235294118], [1.79875241E12, 21.716417910447756], [1.798752325E12, 26.22058823529412], [1.798752445E12, 21.700000000000003]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875246E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79875228E12, "maxY": 0.19178082191780826, "series": [{"data": [[1.79875236E12, 0.046875000000000014], [1.798752315E12, 0.0], [1.79875232E12, 0.0], [1.798752405E12, 0.10447761194029852], [1.79875245E12, 0.0], [1.79875231E12, 0.0], [1.798752395E12, 0.0], [1.7987524E12, 0.14705882352941183], [1.798752355E12, 0.15625000000000008], [1.798752455E12, 0.0], [1.79875239E12, 0.0], [1.798752305E12, 0.0], [1.79875246E12, 0.0], [1.79875235E12, 0.07692307692307693], [1.798752435E12, 0.0], [1.7987523E12, 0.0], [1.798752385E12, 0.0], [1.79875243E12, 0.0], [1.798752345E12, 0.19178082191780826], [1.798752295E12, 0.0], [1.79875238E12, 0.0], [1.79875234E12, 0.1311475409836066], [1.798752425E12, 0.0], [1.79875229E12, 0.0], [1.798752375E12, 0.0], [1.798752335E12, 0.0], [1.79875242E12, 0.029850746268656716], [1.79875237E12, 0.0], [1.798752285E12, 0.0], [1.79875233E12, 0.0], [1.798752415E12, 0.12121212121212123], [1.79875244E12, 0.0], [1.79875228E12, 0.0], [1.798752365E12, 0.0], [1.79875241E12, 0.13432835820895522], [1.798752325E12, 0.0], [1.798752445E12, 0.0]], "isOverall": false, "label": "Listado de incidencias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875246E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 9.0, "minX": 1.79875228E12, "maxY": 113.0, "series": [{"data": [[1.79875236E12, 61.0], [1.798752315E12, 50.0], [1.79875232E12, 70.0], [1.798752405E12, 68.0], [1.79875245E12, 58.0], [1.79875231E12, 49.0], [1.798752395E12, 73.0], [1.7987524E12, 98.0], [1.798752355E12, 113.0], [1.798752455E12, 51.0], [1.79875239E12, 48.0], [1.798752305E12, 46.0], [1.79875246E12, 17.0], [1.79875235E12, 52.0], [1.798752435E12, 78.0], [1.7987523E12, 66.0], [1.798752385E12, 51.0], [1.79875243E12, 58.0], [1.798752345E12, 104.0], [1.798752295E12, 43.0], [1.79875238E12, 48.0], [1.79875234E12, 67.0], [1.798752425E12, 92.0], [1.79875229E12, 43.0], [1.798752375E12, 50.0], [1.798752335E12, 88.0], [1.79875242E12, 70.0], [1.79875237E12, 62.0], [1.798752285E12, 56.0], [1.79875233E12, 110.0], [1.798752415E12, 58.0], [1.79875244E12, 53.0], [1.79875228E12, 66.0], [1.798752365E12, 71.0], [1.79875241E12, 64.0], [1.798752325E12, 98.0], [1.798752445E12, 55.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79875236E12, 10.0], [1.798752315E12, 10.0], [1.79875232E12, 10.0], [1.798752405E12, 10.0], [1.79875245E12, 9.0], [1.79875231E12, 10.0], [1.798752395E12, 10.0], [1.7987524E12, 11.0], [1.798752355E12, 11.0], [1.798752455E12, 10.0], [1.79875239E12, 9.0], [1.798752305E12, 10.0], [1.79875246E12, 12.0], [1.79875235E12, 11.0], [1.798752435E12, 11.0], [1.7987523E12, 10.0], [1.798752385E12, 10.0], [1.79875243E12, 9.0], [1.798752345E12, 10.0], [1.798752295E12, 10.0], [1.79875238E12, 10.0], [1.79875234E12, 11.0], [1.798752425E12, 10.0], [1.79875229E12, 10.0], [1.798752375E12, 10.0], [1.798752335E12, 11.0], [1.79875242E12, 10.0], [1.79875237E12, 10.0], [1.798752285E12, 11.0], [1.79875233E12, 10.0], [1.798752415E12, 11.0], [1.79875244E12, 10.0], [1.79875228E12, 13.0], [1.798752365E12, 9.0], [1.79875241E12, 10.0], [1.798752325E12, 11.0], [1.798752445E12, 10.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79875236E12, 42.5], [1.798752315E12, 36.400000000000006], [1.79875232E12, 39.2], [1.798752405E12, 47.0], [1.79875245E12, 39.0], [1.79875231E12, 40.2], [1.798752395E12, 39.0], [1.7987524E12, 51.400000000000006], [1.798752355E12, 61.5], [1.798752455E12, 35.2], [1.79875239E12, 31.800000000000004], [1.798752305E12, 37.60000000000001], [1.79875246E12, 17.0], [1.79875235E12, 34.8], [1.798752435E12, 38.4], [1.7987523E12, 42.6], [1.798752385E12, 39.8], [1.79875243E12, 49.400000000000006], [1.798752345E12, 57.60000000000005], [1.798752295E12, 38.0], [1.79875238E12, 36.6], [1.79875234E12, 44.20000000000002], [1.798752425E12, 47.199999999999996], [1.79875229E12, 37.1], [1.798752375E12, 35.7], [1.798752335E12, 61.60000000000001], [1.79875242E12, 48.2], [1.79875237E12, 32.6], [1.798752285E12, 33.0], [1.79875233E12, 36.0], [1.798752415E12, 48.0], [1.79875244E12, 39.2], [1.79875228E12, 66.0], [1.798752365E12, 41.2], [1.79875241E12, 40.0], [1.798752325E12, 36.300000000000004], [1.798752445E12, 41.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79875236E12, 61.0], [1.798752315E12, 50.0], [1.79875232E12, 70.0], [1.798752405E12, 68.0], [1.79875245E12, 58.0], [1.79875231E12, 49.0], [1.798752395E12, 73.0], [1.7987524E12, 98.0], [1.798752355E12, 113.0], [1.798752455E12, 51.0], [1.79875239E12, 48.0], [1.798752305E12, 46.0], [1.79875246E12, 17.0], [1.79875235E12, 52.0], [1.798752435E12, 78.0], [1.7987523E12, 66.0], [1.798752385E12, 51.0], [1.79875243E12, 58.0], [1.798752345E12, 104.0], [1.798752295E12, 43.0], [1.79875238E12, 48.0], [1.79875234E12, 67.0], [1.798752425E12, 92.0], [1.79875229E12, 43.0], [1.798752375E12, 50.0], [1.798752335E12, 88.0], [1.79875242E12, 70.0], [1.79875237E12, 62.0], [1.798752285E12, 56.0], [1.79875233E12, 110.0], [1.798752415E12, 58.0], [1.79875244E12, 53.0], [1.79875228E12, 66.0], [1.798752365E12, 71.0], [1.79875241E12, 64.0], [1.798752325E12, 98.0], [1.798752445E12, 55.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79875236E12, 18.5], [1.798752315E12, 19.0], [1.79875232E12, 17.0], [1.798752405E12, 20.0], [1.79875245E12, 19.5], [1.79875231E12, 17.0], [1.798752395E12, 19.0], [1.7987524E12, 20.5], [1.798752355E12, 25.0], [1.798752455E12, 15.0], [1.79875239E12, 15.0], [1.798752305E12, 14.0], [1.79875246E12, 14.0], [1.79875235E12, 18.0], [1.798752435E12, 18.0], [1.7987523E12, 18.0], [1.798752385E12, 17.5], [1.79875243E12, 17.0], [1.798752345E12, 20.0], [1.798752295E12, 18.0], [1.79875238E12, 15.0], [1.79875234E12, 19.0], [1.798752425E12, 18.0], [1.79875229E12, 15.5], [1.798752375E12, 15.5], [1.798752335E12, 19.0], [1.79875242E12, 19.0], [1.79875237E12, 19.0], [1.798752285E12, 17.0], [1.79875233E12, 16.0], [1.798752415E12, 20.0], [1.79875244E12, 16.0], [1.79875228E12, 26.0], [1.798752365E12, 17.5], [1.79875241E12, 17.0], [1.798752325E12, 23.0], [1.798752445E12, 16.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79875236E12, 52.5], [1.798752315E12, 40.0], [1.79875232E12, 47.19999999999999], [1.798752405E12, 50.0], [1.79875245E12, 41.75], [1.79875231E12, 47.599999999999994], [1.798752395E12, 47.699999999999996], [1.7987524E12, 80.59999999999997], [1.798752355E12, 95.0], [1.798752455E12, 41.19999999999996], [1.79875239E12, 42.8], [1.798752305E12, 42.3], [1.79875246E12, 17.0], [1.79875235E12, 41.09999999999999], [1.798752435E12, 45.599999999999966], [1.7987523E12, 58.19999999999999], [1.798752385E12, 44.900000000000006], [1.79875243E12, 56.599999999999994], [1.798752345E12, 68.69999999999997], [1.798752295E12, 41.19999999999999], [1.79875238E12, 38.8], [1.79875234E12, 50.8], [1.798752425E12, 64.09999999999994], [1.79875229E12, 43.0], [1.798752375E12, 42.24999999999997], [1.798752335E12, 78.0], [1.79875242E12, 57.19999999999999], [1.79875237E12, 50.39999999999999], [1.798752285E12, 53.79999999999997], [1.79875233E12, 93.09999999999985], [1.798752415E12, 51.0], [1.79875244E12, 48.99999999999997], [1.79875228E12, 66.0], [1.798752365E12, 47.0], [1.79875241E12, 43.79999999999998], [1.798752325E12, 72.19999999999999], [1.798752445E12, 47.45]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875246E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 14.5, "minX": 1.0, "maxY": 43.5, "series": [{"data": [[2.0, 22.0], [8.0, 25.5], [9.0, 18.0], [10.0, 17.0], [11.0, 17.0], [3.0, 21.0], [12.0, 17.0], [13.0, 18.0], [14.0, 17.0], [15.0, 18.0], [1.0, 43.5], [4.0, 14.5], [16.0, 18.5], [17.0, 16.0], [18.0, 18.0], [6.0, 17.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 18.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 14.5, "minX": 1.0, "maxY": 43.5, "series": [{"data": [[2.0, 21.5], [8.0, 25.5], [9.0, 18.0], [10.0, 17.0], [11.0, 17.0], [3.0, 21.0], [12.0, 17.0], [13.0, 18.0], [14.0, 17.0], [15.0, 18.0], [1.0, 43.5], [4.0, 14.5], [16.0, 18.0], [17.0, 16.0], [18.0, 18.0], [6.0, 17.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 18.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.8, "minX": 1.79875228E12, "maxY": 14.4, "series": [{"data": [[1.79875236E12, 12.6], [1.798752315E12, 13.0], [1.79875232E12, 12.6], [1.798752405E12, 13.2], [1.79875245E12, 12.8], [1.79875231E12, 13.8], [1.798752395E12, 13.0], [1.7987524E12, 13.8], [1.798752355E12, 12.8], [1.798752455E12, 13.4], [1.79875239E12, 12.6], [1.798752305E12, 13.2], [1.79875246E12, 1.2], [1.79875235E12, 13.2], [1.798752435E12, 13.0], [1.7987523E12, 12.6], [1.798752385E12, 14.0], [1.79875243E12, 13.4], [1.798752345E12, 14.4], [1.798752295E12, 11.4], [1.79875238E12, 12.6], [1.79875234E12, 12.2], [1.798752425E12, 12.8], [1.79875229E12, 7.6], [1.798752375E12, 12.4], [1.798752335E12, 13.2], [1.79875242E12, 13.6], [1.79875237E12, 12.6], [1.798752285E12, 4.2], [1.79875233E12, 13.4], [1.798752415E12, 13.2], [1.79875244E12, 12.6], [1.79875228E12, 0.8], [1.798752365E12, 13.6], [1.79875241E12, 13.4], [1.798752325E12, 13.6], [1.798752445E12, 14.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875246E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.8, "minX": 1.79875228E12, "maxY": 14.6, "series": [{"data": [[1.79875236E12, 12.8], [1.798752315E12, 13.4], [1.79875232E12, 12.6], [1.798752405E12, 13.4], [1.79875245E12, 12.8], [1.79875231E12, 13.4], [1.798752395E12, 13.0], [1.7987524E12, 13.6], [1.798752355E12, 12.8], [1.798752455E12, 13.4], [1.79875239E12, 12.6], [1.798752305E12, 13.2], [1.79875246E12, 1.2], [1.79875235E12, 13.0], [1.798752435E12, 13.0], [1.7987523E12, 12.6], [1.798752385E12, 14.0], [1.79875243E12, 13.4], [1.798752345E12, 14.6], [1.798752295E12, 11.4], [1.79875238E12, 12.6], [1.79875234E12, 12.2], [1.798752425E12, 13.0], [1.79875229E12, 7.6], [1.798752375E12, 12.4], [1.798752335E12, 13.4], [1.79875242E12, 13.4], [1.79875237E12, 12.6], [1.798752285E12, 4.2], [1.79875233E12, 13.0], [1.798752415E12, 13.2], [1.79875244E12, 12.6], [1.79875228E12, 0.8], [1.798752365E12, 13.6], [1.79875241E12, 13.4], [1.798752325E12, 13.6], [1.798752445E12, 14.0]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 5000, "maxX": 1.79875246E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.8, "minX": 1.79875228E12, "maxY": 14.6, "series": [{"data": [[1.79875236E12, 12.8], [1.798752315E12, 13.4], [1.79875232E12, 12.6], [1.798752405E12, 13.4], [1.79875245E12, 12.8], [1.79875231E12, 13.4], [1.798752395E12, 13.0], [1.7987524E12, 13.6], [1.798752355E12, 12.8], [1.798752455E12, 13.4], [1.79875239E12, 12.6], [1.798752305E12, 13.2], [1.79875246E12, 1.2], [1.79875235E12, 13.0], [1.798752435E12, 13.0], [1.7987523E12, 12.6], [1.798752385E12, 14.0], [1.79875243E12, 13.4], [1.798752345E12, 14.6], [1.798752295E12, 11.4], [1.79875238E12, 12.6], [1.79875234E12, 12.2], [1.798752425E12, 13.0], [1.79875229E12, 7.6], [1.798752375E12, 12.4], [1.798752335E12, 13.4], [1.79875242E12, 13.4], [1.79875237E12, 12.6], [1.798752285E12, 4.2], [1.79875233E12, 13.0], [1.798752415E12, 13.2], [1.79875244E12, 12.6], [1.79875228E12, 0.8], [1.798752365E12, 13.6], [1.79875241E12, 13.4], [1.798752325E12, 13.6], [1.798752445E12, 14.0]], "isOverall": false, "label": "Listado de incidencias-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875246E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.8, "minX": 1.79875228E12, "maxY": 14.6, "series": [{"data": [[1.79875236E12, 12.8], [1.798752315E12, 13.4], [1.79875232E12, 12.6], [1.798752405E12, 13.4], [1.79875245E12, 12.8], [1.79875231E12, 13.4], [1.798752395E12, 13.0], [1.7987524E12, 13.6], [1.798752355E12, 12.8], [1.798752455E12, 13.4], [1.79875239E12, 12.6], [1.798752305E12, 13.2], [1.79875246E12, 1.2], [1.79875235E12, 13.0], [1.798752435E12, 13.0], [1.7987523E12, 12.6], [1.798752385E12, 14.0], [1.79875243E12, 13.4], [1.798752345E12, 14.6], [1.798752295E12, 11.4], [1.79875238E12, 12.6], [1.79875234E12, 12.2], [1.798752425E12, 13.0], [1.79875229E12, 7.6], [1.798752375E12, 12.4], [1.798752335E12, 13.4], [1.79875242E12, 13.4], [1.79875237E12, 12.6], [1.798752285E12, 4.2], [1.79875233E12, 13.0], [1.798752415E12, 13.2], [1.79875244E12, 12.6], [1.79875228E12, 0.8], [1.798752365E12, 13.6], [1.79875241E12, 13.4], [1.798752325E12, 13.6], [1.798752445E12, 14.0]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 5000, "maxX": 1.79875246E12, "title": "Total Transactions Per Second"}},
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

