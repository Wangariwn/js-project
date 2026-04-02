// create a new promise
const delayedPromise = new
Promise ((resolve) => {
    // setTimout to delay resolution
    setTimeout(() => {
        resolve('Task Complete!');
    },
    // 2 seconds
    2000);
});

delayedPromise.then((message) => {
    console.log(message) ;
    //logs 'task complete!' after 2 seconds
    });


    console.log ("Waiting for the task to be completed")


    //factorial

    const factorial = (n) => {
        if (n === 0 || n === 1){
            return 1;
        }else {
            return n*factorial(n-1);
        }
    }

    console.log(factorial(5));