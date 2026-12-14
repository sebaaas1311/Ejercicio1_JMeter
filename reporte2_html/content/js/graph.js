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
        data: {"result": {"minY": 354.0, "minX": 0.0, "maxY": 1446.0, "series": [{"data": [[0.0, 354.0], [0.1, 365.0], [0.2, 378.0], [0.3, 378.0], [0.4, 380.0], [0.5, 381.0], [0.6, 381.0], [0.7, 382.0], [0.8, 382.0], [0.9, 383.0], [1.0, 383.0], [1.1, 384.0], [1.2, 385.0], [1.3, 385.0], [1.4, 385.0], [1.5, 386.0], [1.6, 386.0], [1.7, 386.0], [1.8, 386.0], [1.9, 386.0], [2.0, 386.0], [2.1, 387.0], [2.2, 387.0], [2.3, 387.0], [2.4, 387.0], [2.5, 387.0], [2.6, 387.0], [2.7, 388.0], [2.8, 388.0], [2.9, 388.0], [3.0, 388.0], [3.1, 388.0], [3.2, 388.0], [3.3, 388.0], [3.4, 388.0], [3.5, 388.0], [3.6, 388.0], [3.7, 388.0], [3.8, 389.0], [3.9, 389.0], [4.0, 389.0], [4.1, 389.0], [4.2, 389.0], [4.3, 389.0], [4.4, 389.0], [4.5, 389.0], [4.6, 389.0], [4.7, 390.0], [4.8, 390.0], [4.9, 390.0], [5.0, 390.0], [5.1, 390.0], [5.2, 390.0], [5.3, 390.0], [5.4, 390.0], [5.5, 390.0], [5.6, 390.0], [5.7, 390.0], [5.8, 391.0], [5.9, 391.0], [6.0, 391.0], [6.1, 391.0], [6.2, 391.0], [6.3, 391.0], [6.4, 391.0], [6.5, 391.0], [6.6, 391.0], [6.7, 391.0], [6.8, 391.0], [6.9, 391.0], [7.0, 392.0], [7.1, 392.0], [7.2, 392.0], [7.3, 392.0], [7.4, 392.0], [7.5, 392.0], [7.6, 392.0], [7.7, 392.0], [7.8, 392.0], [7.9, 392.0], [8.0, 392.0], [8.1, 392.0], [8.2, 392.0], [8.3, 392.0], [8.4, 392.0], [8.5, 392.0], [8.6, 393.0], [8.7, 393.0], [8.8, 393.0], [8.9, 393.0], [9.0, 393.0], [9.1, 393.0], [9.2, 393.0], [9.3, 393.0], [9.4, 393.0], [9.5, 393.0], [9.6, 393.0], [9.7, 393.0], [9.8, 393.0], [9.9, 394.0], [10.0, 394.0], [10.1, 394.0], [10.2, 394.0], [10.3, 394.0], [10.4, 394.0], [10.5, 394.0], [10.6, 394.0], [10.7, 394.0], [10.8, 394.0], [10.9, 394.0], [11.0, 394.0], [11.1, 394.0], [11.2, 394.0], [11.3, 394.0], [11.4, 394.0], [11.5, 394.0], [11.6, 394.0], [11.7, 394.0], [11.8, 394.0], [11.9, 395.0], [12.0, 395.0], [12.1, 395.0], [12.2, 395.0], [12.3, 395.0], [12.4, 395.0], [12.5, 395.0], [12.6, 395.0], [12.7, 395.0], [12.8, 395.0], [12.9, 395.0], [13.0, 395.0], [13.1, 395.0], [13.2, 395.0], [13.3, 395.0], [13.4, 395.0], [13.5, 395.0], [13.6, 395.0], [13.7, 395.0], [13.8, 395.0], [13.9, 395.0], [14.0, 395.0], [14.1, 395.0], [14.2, 395.0], [14.3, 395.0], [14.4, 395.0], [14.5, 396.0], [14.6, 396.0], [14.7, 396.0], [14.8, 396.0], [14.9, 396.0], [15.0, 396.0], [15.1, 396.0], [15.2, 396.0], [15.3, 396.0], [15.4, 396.0], [15.5, 396.0], [15.6, 396.0], [15.7, 396.0], [15.8, 396.0], [15.9, 396.0], [16.0, 396.0], [16.1, 396.0], [16.2, 396.0], [16.3, 396.0], [16.4, 396.0], [16.5, 396.0], [16.6, 397.0], [16.7, 397.0], [16.8, 397.0], [16.9, 397.0], [17.0, 397.0], [17.1, 397.0], [17.2, 397.0], [17.3, 397.0], [17.4, 397.0], [17.5, 397.0], [17.6, 397.0], [17.7, 397.0], [17.8, 397.0], [17.9, 397.0], [18.0, 397.0], [18.1, 397.0], [18.2, 397.0], [18.3, 397.0], [18.4, 397.0], [18.5, 397.0], [18.6, 397.0], [18.7, 397.0], [18.8, 397.0], [18.9, 397.0], [19.0, 398.0], [19.1, 398.0], [19.2, 398.0], [19.3, 398.0], [19.4, 398.0], [19.5, 398.0], [19.6, 398.0], [19.7, 398.0], [19.8, 398.0], [19.9, 398.0], [20.0, 398.0], [20.1, 398.0], [20.2, 398.0], [20.3, 398.0], [20.4, 398.0], [20.5, 398.0], [20.6, 398.0], [20.7, 398.0], [20.8, 398.0], [20.9, 398.0], [21.0, 398.0], [21.1, 398.0], [21.2, 398.0], [21.3, 398.0], [21.4, 398.0], [21.5, 398.0], [21.6, 398.0], [21.7, 398.0], [21.8, 399.0], [21.9, 399.0], [22.0, 399.0], [22.1, 399.0], [22.2, 399.0], [22.3, 399.0], [22.4, 399.0], [22.5, 399.0], [22.6, 399.0], [22.7, 399.0], [22.8, 399.0], [22.9, 399.0], [23.0, 399.0], [23.1, 399.0], [23.2, 399.0], [23.3, 399.0], [23.4, 399.0], [23.5, 399.0], [23.6, 399.0], [23.7, 399.0], [23.8, 399.0], [23.9, 399.0], [24.0, 399.0], [24.1, 399.0], [24.2, 399.0], [24.3, 399.0], [24.4, 399.0], [24.5, 399.0], [24.6, 399.0], [24.7, 400.0], [24.8, 400.0], [24.9, 400.0], [25.0, 400.0], [25.1, 400.0], [25.2, 400.0], [25.3, 400.0], [25.4, 400.0], [25.5, 400.0], [25.6, 400.0], [25.7, 400.0], [25.8, 400.0], [25.9, 400.0], [26.0, 400.0], [26.1, 400.0], [26.2, 400.0], [26.3, 400.0], [26.4, 400.0], [26.5, 400.0], [26.6, 400.0], [26.7, 400.0], [26.8, 400.0], [26.9, 400.0], [27.0, 400.0], [27.1, 400.0], [27.2, 400.0], [27.3, 400.0], [27.4, 400.0], [27.5, 400.0], [27.6, 400.0], [27.7, 400.0], [27.8, 400.0], [27.9, 400.0], [28.0, 400.0], [28.1, 400.0], [28.2, 401.0], [28.3, 401.0], [28.4, 401.0], [28.5, 401.0], [28.6, 401.0], [28.7, 401.0], [28.8, 401.0], [28.9, 401.0], [29.0, 401.0], [29.1, 401.0], [29.2, 401.0], [29.3, 401.0], [29.4, 401.0], [29.5, 401.0], [29.6, 401.0], [29.7, 401.0], [29.8, 401.0], [29.9, 401.0], [30.0, 401.0], [30.1, 401.0], [30.2, 401.0], [30.3, 401.0], [30.4, 401.0], [30.5, 401.0], [30.6, 401.0], [30.7, 401.0], [30.8, 401.0], [30.9, 401.0], [31.0, 401.0], [31.1, 402.0], [31.2, 402.0], [31.3, 402.0], [31.4, 402.0], [31.5, 402.0], [31.6, 402.0], [31.7, 402.0], [31.8, 402.0], [31.9, 402.0], [32.0, 402.0], [32.1, 402.0], [32.2, 402.0], [32.3, 402.0], [32.4, 402.0], [32.5, 402.0], [32.6, 402.0], [32.7, 402.0], [32.8, 402.0], [32.9, 402.0], [33.0, 402.0], [33.1, 402.0], [33.2, 402.0], [33.3, 402.0], [33.4, 402.0], [33.5, 402.0], [33.6, 402.0], [33.7, 402.0], [33.8, 402.0], [33.9, 402.0], [34.0, 402.0], [34.1, 403.0], [34.2, 403.0], [34.3, 403.0], [34.4, 403.0], [34.5, 403.0], [34.6, 403.0], [34.7, 403.0], [34.8, 403.0], [34.9, 403.0], [35.0, 403.0], [35.1, 403.0], [35.2, 403.0], [35.3, 403.0], [35.4, 403.0], [35.5, 403.0], [35.6, 403.0], [35.7, 403.0], [35.8, 403.0], [35.9, 403.0], [36.0, 403.0], [36.1, 403.0], [36.2, 403.0], [36.3, 403.0], [36.4, 403.0], [36.5, 403.0], [36.6, 403.0], [36.7, 403.0], [36.8, 403.0], [36.9, 403.0], [37.0, 403.0], [37.1, 404.0], [37.2, 404.0], [37.3, 404.0], [37.4, 404.0], [37.5, 404.0], [37.6, 404.0], [37.7, 404.0], [37.8, 404.0], [37.9, 404.0], [38.0, 404.0], [38.1, 404.0], [38.2, 404.0], [38.3, 404.0], [38.4, 404.0], [38.5, 404.0], [38.6, 404.0], [38.7, 404.0], [38.8, 404.0], [38.9, 404.0], [39.0, 404.0], [39.1, 404.0], [39.2, 404.0], [39.3, 404.0], [39.4, 404.0], [39.5, 404.0], [39.6, 404.0], [39.7, 404.0], [39.8, 404.0], [39.9, 404.0], [40.0, 404.0], [40.1, 405.0], [40.2, 405.0], [40.3, 405.0], [40.4, 405.0], [40.5, 405.0], [40.6, 405.0], [40.7, 405.0], [40.8, 405.0], [40.9, 405.0], [41.0, 405.0], [41.1, 405.0], [41.2, 405.0], [41.3, 405.0], [41.4, 405.0], [41.5, 405.0], [41.6, 405.0], [41.7, 405.0], [41.8, 405.0], [41.9, 405.0], [42.0, 405.0], [42.1, 405.0], [42.2, 405.0], [42.3, 405.0], [42.4, 405.0], [42.5, 405.0], [42.6, 405.0], [42.7, 405.0], [42.8, 405.0], [42.9, 405.0], [43.0, 405.0], [43.1, 405.0], [43.2, 405.0], [43.3, 405.0], [43.4, 406.0], [43.5, 406.0], [43.6, 406.0], [43.7, 406.0], [43.8, 406.0], [43.9, 406.0], [44.0, 406.0], [44.1, 406.0], [44.2, 406.0], [44.3, 406.0], [44.4, 406.0], [44.5, 406.0], [44.6, 406.0], [44.7, 406.0], [44.8, 406.0], [44.9, 406.0], [45.0, 406.0], [45.1, 406.0], [45.2, 406.0], [45.3, 406.0], [45.4, 406.0], [45.5, 406.0], [45.6, 406.0], [45.7, 406.0], [45.8, 406.0], [45.9, 406.0], [46.0, 406.0], [46.1, 406.0], [46.2, 406.0], [46.3, 407.0], [46.4, 407.0], [46.5, 407.0], [46.6, 407.0], [46.7, 407.0], [46.8, 407.0], [46.9, 407.0], [47.0, 407.0], [47.1, 407.0], [47.2, 407.0], [47.3, 407.0], [47.4, 407.0], [47.5, 407.0], [47.6, 407.0], [47.7, 407.0], [47.8, 407.0], [47.9, 407.0], [48.0, 407.0], [48.1, 407.0], [48.2, 407.0], [48.3, 407.0], [48.4, 407.0], [48.5, 407.0], [48.6, 407.0], [48.7, 408.0], [48.8, 408.0], [48.9, 408.0], [49.0, 408.0], [49.1, 408.0], [49.2, 408.0], [49.3, 408.0], [49.4, 408.0], [49.5, 408.0], [49.6, 408.0], [49.7, 408.0], [49.8, 408.0], [49.9, 408.0], [50.0, 408.0], [50.1, 408.0], [50.2, 408.0], [50.3, 408.0], [50.4, 408.0], [50.5, 408.0], [50.6, 408.0], [50.7, 409.0], [50.8, 409.0], [50.9, 409.0], [51.0, 409.0], [51.1, 409.0], [51.2, 409.0], [51.3, 409.0], [51.4, 409.0], [51.5, 409.0], [51.6, 409.0], [51.7, 409.0], [51.8, 409.0], [51.9, 409.0], [52.0, 409.0], [52.1, 409.0], [52.2, 409.0], [52.3, 409.0], [52.4, 410.0], [52.5, 410.0], [52.6, 410.0], [52.7, 410.0], [52.8, 410.0], [52.9, 410.0], [53.0, 410.0], [53.1, 410.0], [53.2, 410.0], [53.3, 410.0], [53.4, 410.0], [53.5, 410.0], [53.6, 410.0], [53.7, 410.0], [53.8, 410.0], [53.9, 410.0], [54.0, 410.0], [54.1, 410.0], [54.2, 410.0], [54.3, 410.0], [54.4, 410.0], [54.5, 410.0], [54.6, 410.0], [54.7, 410.0], [54.8, 410.0], [54.9, 410.0], [55.0, 410.0], [55.1, 410.0], [55.2, 411.0], [55.3, 411.0], [55.4, 411.0], [55.5, 411.0], [55.6, 411.0], [55.7, 411.0], [55.8, 411.0], [55.9, 411.0], [56.0, 411.0], [56.1, 411.0], [56.2, 411.0], [56.3, 411.0], [56.4, 411.0], [56.5, 411.0], [56.6, 411.0], [56.7, 411.0], [56.8, 411.0], [56.9, 411.0], [57.0, 411.0], [57.1, 411.0], [57.2, 411.0], [57.3, 411.0], [57.4, 412.0], [57.5, 412.0], [57.6, 412.0], [57.7, 412.0], [57.8, 412.0], [57.9, 412.0], [58.0, 412.0], [58.1, 412.0], [58.2, 412.0], [58.3, 412.0], [58.4, 412.0], [58.5, 412.0], [58.6, 412.0], [58.7, 412.0], [58.8, 412.0], [58.9, 412.0], [59.0, 412.0], [59.1, 412.0], [59.2, 412.0], [59.3, 413.0], [59.4, 413.0], [59.5, 413.0], [59.6, 413.0], [59.7, 413.0], [59.8, 413.0], [59.9, 413.0], [60.0, 413.0], [60.1, 413.0], [60.2, 413.0], [60.3, 413.0], [60.4, 413.0], [60.5, 413.0], [60.6, 413.0], [60.7, 413.0], [60.8, 413.0], [60.9, 414.0], [61.0, 414.0], [61.1, 414.0], [61.2, 414.0], [61.3, 414.0], [61.4, 414.0], [61.5, 414.0], [61.6, 414.0], [61.7, 414.0], [61.8, 414.0], [61.9, 414.0], [62.0, 414.0], [62.1, 414.0], [62.2, 414.0], [62.3, 414.0], [62.4, 415.0], [62.5, 415.0], [62.6, 415.0], [62.7, 415.0], [62.8, 415.0], [62.9, 415.0], [63.0, 415.0], [63.1, 415.0], [63.2, 415.0], [63.3, 415.0], [63.4, 415.0], [63.5, 415.0], [63.6, 415.0], [63.7, 415.0], [63.8, 415.0], [63.9, 415.0], [64.0, 415.0], [64.1, 415.0], [64.2, 415.0], [64.3, 415.0], [64.4, 415.0], [64.5, 415.0], [64.6, 416.0], [64.7, 416.0], [64.8, 416.0], [64.9, 416.0], [65.0, 416.0], [65.1, 416.0], [65.2, 416.0], [65.3, 416.0], [65.4, 416.0], [65.5, 416.0], [65.6, 416.0], [65.7, 416.0], [65.8, 416.0], [65.9, 416.0], [66.0, 416.0], [66.1, 416.0], [66.2, 416.0], [66.3, 416.0], [66.4, 417.0], [66.5, 417.0], [66.6, 417.0], [66.7, 417.0], [66.8, 417.0], [66.9, 417.0], [67.0, 417.0], [67.1, 417.0], [67.2, 417.0], [67.3, 417.0], [67.4, 417.0], [67.5, 417.0], [67.6, 417.0], [67.7, 417.0], [67.8, 417.0], [67.9, 417.0], [68.0, 418.0], [68.1, 418.0], [68.2, 418.0], [68.3, 418.0], [68.4, 418.0], [68.5, 418.0], [68.6, 418.0], [68.7, 418.0], [68.8, 418.0], [68.9, 418.0], [69.0, 418.0], [69.1, 419.0], [69.2, 419.0], [69.3, 419.0], [69.4, 419.0], [69.5, 419.0], [69.6, 419.0], [69.7, 419.0], [69.8, 419.0], [69.9, 419.0], [70.0, 419.0], [70.1, 419.0], [70.2, 419.0], [70.3, 419.0], [70.4, 419.0], [70.5, 419.0], [70.6, 419.0], [70.7, 420.0], [70.8, 420.0], [70.9, 420.0], [71.0, 420.0], [71.1, 420.0], [71.2, 420.0], [71.3, 420.0], [71.4, 420.0], [71.5, 420.0], [71.6, 420.0], [71.7, 420.0], [71.8, 420.0], [71.9, 420.0], [72.0, 421.0], [72.1, 421.0], [72.2, 421.0], [72.3, 421.0], [72.4, 421.0], [72.5, 421.0], [72.6, 421.0], [72.7, 421.0], [72.8, 421.0], [72.9, 421.0], [73.0, 422.0], [73.1, 422.0], [73.2, 422.0], [73.3, 422.0], [73.4, 422.0], [73.5, 422.0], [73.6, 422.0], [73.7, 422.0], [73.8, 422.0], [73.9, 422.0], [74.0, 422.0], [74.1, 422.0], [74.2, 423.0], [74.3, 423.0], [74.4, 423.0], [74.5, 423.0], [74.6, 423.0], [74.7, 423.0], [74.8, 423.0], [74.9, 424.0], [75.0, 424.0], [75.1, 424.0], [75.2, 424.0], [75.3, 424.0], [75.4, 424.0], [75.5, 424.0], [75.6, 424.0], [75.7, 424.0], [75.8, 424.0], [75.9, 424.0], [76.0, 424.0], [76.1, 424.0], [76.2, 425.0], [76.3, 425.0], [76.4, 425.0], [76.5, 425.0], [76.6, 425.0], [76.7, 425.0], [76.8, 425.0], [76.9, 426.0], [77.0, 426.0], [77.1, 426.0], [77.2, 426.0], [77.3, 426.0], [77.4, 426.0], [77.5, 426.0], [77.6, 426.0], [77.7, 426.0], [77.8, 427.0], [77.9, 427.0], [78.0, 427.0], [78.1, 427.0], [78.2, 427.0], [78.3, 428.0], [78.4, 428.0], [78.5, 428.0], [78.6, 428.0], [78.7, 428.0], [78.8, 429.0], [78.9, 429.0], [79.0, 429.0], [79.1, 429.0], [79.2, 429.0], [79.3, 429.0], [79.4, 429.0], [79.5, 430.0], [79.6, 430.0], [79.7, 430.0], [79.8, 430.0], [79.9, 430.0], [80.0, 430.0], [80.1, 431.0], [80.2, 431.0], [80.3, 431.0], [80.4, 431.0], [80.5, 431.0], [80.6, 431.0], [80.7, 432.0], [80.8, 432.0], [80.9, 432.0], [81.0, 432.0], [81.1, 432.0], [81.2, 433.0], [81.3, 433.0], [81.4, 433.0], [81.5, 434.0], [81.6, 434.0], [81.7, 434.0], [81.8, 434.0], [81.9, 434.0], [82.0, 435.0], [82.1, 435.0], [82.2, 435.0], [82.3, 436.0], [82.4, 436.0], [82.5, 436.0], [82.6, 436.0], [82.7, 437.0], [82.8, 437.0], [82.9, 437.0], [83.0, 437.0], [83.1, 437.0], [83.2, 438.0], [83.3, 438.0], [83.4, 438.0], [83.5, 439.0], [83.6, 439.0], [83.7, 439.0], [83.8, 439.0], [83.9, 440.0], [84.0, 441.0], [84.1, 441.0], [84.2, 441.0], [84.3, 441.0], [84.4, 442.0], [84.5, 443.0], [84.6, 443.0], [84.7, 443.0], [84.8, 443.0], [84.9, 443.0], [85.0, 444.0], [85.1, 444.0], [85.2, 444.0], [85.3, 444.0], [85.4, 445.0], [85.5, 445.0], [85.6, 446.0], [85.7, 446.0], [85.8, 446.0], [85.9, 447.0], [86.0, 447.0], [86.1, 447.0], [86.2, 447.0], [86.3, 447.0], [86.4, 447.0], [86.5, 448.0], [86.6, 448.0], [86.7, 448.0], [86.8, 448.0], [86.9, 449.0], [87.0, 449.0], [87.1, 449.0], [87.2, 450.0], [87.3, 451.0], [87.4, 451.0], [87.5, 451.0], [87.6, 451.0], [87.7, 452.0], [87.8, 452.0], [87.9, 453.0], [88.0, 453.0], [88.1, 453.0], [88.2, 453.0], [88.3, 454.0], [88.4, 454.0], [88.5, 454.0], [88.6, 455.0], [88.7, 456.0], [88.8, 456.0], [88.9, 456.0], [89.0, 457.0], [89.1, 458.0], [89.2, 459.0], [89.3, 460.0], [89.4, 460.0], [89.5, 460.0], [89.6, 461.0], [89.7, 462.0], [89.8, 462.0], [89.9, 463.0], [90.0, 464.0], [90.1, 464.0], [90.2, 464.0], [90.3, 466.0], [90.4, 466.0], [90.5, 467.0], [90.6, 468.0], [90.7, 469.0], [90.8, 469.0], [90.9, 470.0], [91.0, 470.0], [91.1, 471.0], [91.2, 471.0], [91.3, 472.0], [91.4, 473.0], [91.5, 473.0], [91.6, 474.0], [91.7, 475.0], [91.8, 475.0], [91.9, 476.0], [92.0, 477.0], [92.1, 477.0], [92.2, 478.0], [92.3, 479.0], [92.4, 480.0], [92.5, 481.0], [92.6, 481.0], [92.7, 482.0], [92.8, 482.0], [92.9, 483.0], [93.0, 483.0], [93.1, 484.0], [93.2, 485.0], [93.3, 485.0], [93.4, 486.0], [93.5, 487.0], [93.6, 489.0], [93.7, 490.0], [93.8, 490.0], [93.9, 490.0], [94.0, 490.0], [94.1, 491.0], [94.2, 491.0], [94.3, 493.0], [94.4, 493.0], [94.5, 495.0], [94.6, 495.0], [94.7, 495.0], [94.8, 495.0], [94.9, 496.0], [95.0, 497.0], [95.1, 497.0], [95.2, 497.0], [95.3, 498.0], [95.4, 498.0], [95.5, 498.0], [95.6, 499.0], [95.7, 499.0], [95.8, 499.0], [95.9, 500.0], [96.0, 502.0], [96.1, 504.0], [96.2, 504.0], [96.3, 506.0], [96.4, 507.0], [96.5, 508.0], [96.6, 508.0], [96.7, 509.0], [96.8, 511.0], [96.9, 515.0], [97.0, 519.0], [97.1, 520.0], [97.2, 520.0], [97.3, 526.0], [97.4, 527.0], [97.5, 530.0], [97.6, 532.0], [97.7, 533.0], [97.8, 537.0], [97.9, 538.0], [98.0, 539.0], [98.1, 547.0], [98.2, 548.0], [98.3, 550.0], [98.4, 560.0], [98.5, 560.0], [98.6, 566.0], [98.7, 580.0], [98.8, 581.0], [98.9, 602.0], [99.0, 617.0], [99.1, 661.0], [99.2, 694.0], [99.3, 695.0], [99.4, 717.0], [99.5, 958.0], [99.6, 960.0], [99.7, 1172.0], [99.8, 1423.0], [99.9, 1438.0], [100.0, 1446.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 922.0, "series": [{"data": [[1100.0, 1.0], [300.0, 320.0], [600.0, 6.0], [1400.0, 3.0], [700.0, 2.0], [400.0, 922.0], [900.0, 2.0], [1000.0, 1.0], [500.0, 39.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 53.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1243.0, "series": [{"data": [[0.0, 1243.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 53.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 36.63168724279836, "minX": 1.79692266E12, "maxY": 37.61111111111111, "series": [{"data": [[1.79692272E12, 37.61111111111111], [1.79692266E12, 36.63168724279836]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79692272E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 389.0, "minX": 1.0, "maxY": 844.6666666666666, "series": [{"data": [[32.0, 404.7142857142857], [33.0, 410.375], [2.0, 402.0], [34.0, 428.6666666666667], [35.0, 432.25], [36.0, 449.27272727272725], [37.0, 439.75], [38.0, 416.1111111111111], [39.0, 416.0], [40.0, 423.31544256120503], [3.0, 405.0], [4.0, 389.0], [5.0, 844.6666666666666], [6.0, 589.0], [7.0, 404.0], [8.0, 492.2857142857143], [9.0, 411.6], [10.0, 405.28571428571433], [11.0, 412.42857142857144], [12.0, 413.0], [13.0, 402.4285714285714], [14.0, 424.5], [15.0, 403.125], [16.0, 407.5], [1.0, 402.0], [17.0, 407.77777777777777], [18.0, 401.0], [19.0, 411.0], [20.0, 409.1111111111111], [21.0, 405.0], [22.0, 409.125], [23.0, 403.4], [24.0, 410.22222222222223], [25.0, 406.875], [26.0, 408.57142857142856], [27.0, 401.6666666666667], [28.0, 414.85714285714283], [29.0, 454.8333333333333], [30.0, 414.0], [31.0, 408.0]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[36.876543209876566, 423.4074074074075]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 40.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1284.05, "minX": 1.79692266E12, "maxY": 14416.733333333334, "series": [{"data": [[1.79692272E12, 4808.45], [1.79692266E12, 14416.733333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79692272E12, 1284.05], [1.79692266E12, 3852.4]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79692272E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 416.10802469135825, "minX": 1.79692266E12, "maxY": 425.84053497942443, "series": [{"data": [[1.79692272E12, 416.10802469135825], [1.79692266E12, 425.84053497942443]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79692272E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 416.10185185185213, "minX": 1.79692266E12, "maxY": 425.828189300411, "series": [{"data": [[1.79692272E12, 416.10185185185213], [1.79692266E12, 425.828189300411]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79692272E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 54.574074074074076, "minX": 1.79692266E12, "maxY": 60.06995884773662, "series": [{"data": [[1.79692272E12, 54.574074074074076], [1.79692266E12, 60.06995884773662]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79692272E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 354.0, "minX": 1.79692266E12, "maxY": 1446.0, "series": [{"data": [[1.79692272E12, 703.0], [1.79692266E12, 1446.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79692272E12, 380.0], [1.79692266E12, 354.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79692272E12, 453.0], [1.79692266E12, 467.70000000000005]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79692272E12, 553.0], [1.79692266E12, 669.9099999999994]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79692272E12, 405.0], [1.79692266E12, 410.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79692272E12, 495.0], [1.79692266E12, 497.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79692272E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 402.0, "minX": 4.0, "maxY": 959.0, "series": [{"data": [[4.0, 959.0], [16.0, 414.5], [17.0, 402.0], [18.0, 407.0], [19.0, 402.0], [20.0, 404.0], [21.0, 411.0], [22.0, 406.5], [23.0, 410.0], [24.0, 406.0], [25.0, 414.0], [26.0, 412.5], [27.0, 426.0], [28.0, 410.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 28.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 402.0, "minX": 4.0, "maxY": 959.0, "series": [{"data": [[4.0, 959.0], [16.0, 414.5], [17.0, 402.0], [18.0, 407.0], [19.0, 402.0], [20.0, 404.0], [21.0, 411.0], [22.0, 406.5], [23.0, 410.0], [24.0, 406.0], [25.0, 414.0], [26.0, 412.0], [27.0, 426.0], [28.0, 410.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 28.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 5.25, "minX": 1.79692266E12, "maxY": 16.35, "series": [{"data": [[1.79692272E12, 5.25], [1.79692266E12, 16.35]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79692272E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 5.4, "minX": 1.79692266E12, "maxY": 16.2, "series": [{"data": [[1.79692272E12, 5.4], [1.79692266E12, 16.2]], "isOverall": false, "label": "201", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79692272E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 5.4, "minX": 1.79692266E12, "maxY": 16.2, "series": [{"data": [[1.79692272E12, 5.4], [1.79692266E12, 16.2]], "isOverall": false, "label": "HTTP Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79692272E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 5.4, "minX": 1.79692266E12, "maxY": 16.2, "series": [{"data": [[1.79692272E12, 5.4], [1.79692266E12, 16.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79692272E12, "title": "Total Transactions Per Second"}},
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

