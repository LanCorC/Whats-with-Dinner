console.log("ola!");
const url =
"https://q4qi4erpk7ixerjhcqhmmynxdm0tjabe.lambda-url.ap-southeast-2.on.aws/test/is/this?key=value&key2=value2"
console.log(url);
const data = await fetch(url);
const result = await data.text();
console.log(result);