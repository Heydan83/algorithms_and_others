// function sockMerchant(n, ar) {
//     let copySocks = [...ar.slice(1, ar.length)];
//     console.log('inicial copySocks: ', copySocks);
//     let pairCount = 0;
    
//     for (let i = 0; i < ar.length; i++) {

//         for (let j = 0; j < copySocks.length; j++) {
//             console.log('valor de arr[i]: ', ar[i]);
//             console.log('valor de copySocks[j]: ', copySocks[j]);
//             if (ar[i] === copySocks[j]) {
//                 pairCount++;
//                 copySocks = [...copySocks.slice(0, j), ...copySocks.slice(j + 1, copySocks.length)];
//                 console.log('reduciendo copySocks: ', copySocks);
//                 console.log('pairCount: ', pairCount);
//                 copySocks = [...copySocks.slice(1, copySocks.length)];
//                 console.log('will start at copySocks: ', copySocks);
//                 break;
//             }
//         }
//     }
    
//     console.log(pairCount);
// }

// sockMerchant(9, [10, 20, 20, 10, 10, 30, 50, 10, 20]); // 3

// function sockMerchant(n, ar) {
//     let copySocks = [...ar];
//     let sameSocks = false;
//     let pairCount = 0;
    
//     for (let i = 0; i < ar.length; i++) {
        
//         for (let j = 0; j < copySocks.length; j++) {
//             console.log('valor de arr[i]: ', ar[i]);
//             console.log('valor de copySocks[j]: ', copySocks[j]);
//             if (ar[i] === copySocks[j] && sameSocks) {
//                 sameSocks = false;
//                 pairCount++;
//                 copySocks = [...copySocks.slice(0, j), ...copySocks.slice(j + 1, copySocks.length)];
//                 console.log('reduciendo copySocks: ', copySocks);
//                 console.log('pairCount: ', pairCount);
//                 break;
//             }
//             if (ar[i] === copySocks[j] && !sameSocks) {
//                 sameSocks = true;
//                 copySocks = [...copySocks.slice(0, j), ...copySocks.slice(j + 1, copySocks.length)];
//                 console.log('quitando el mismo Socks: ', copySocks);
//             }
//         }
//     }
    
//     console.log(pairCount);
// }

// sockMerchant(9, [10, 20, 20, 10, 10, 30, 50, 10, 20]); // 3
