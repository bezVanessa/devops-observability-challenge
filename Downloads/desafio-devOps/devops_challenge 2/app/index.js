const express = require('express');
const promClient = require('prom-client');
const register = promClient.register;

const app = express();
const PORT = process.env.PORT || 5000;

const requestCounter = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['status_code']
});

const onlineUsersGauge = new promClient.Gauge({
  name: 'logged_in_users',
  help: 'Number of users currently logged in'
});

const responseTimeHistogram = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of API responses in seconds'
});

let resetOnlineUsers = false;

function randomNormal(min, max, skew) {
  let u=0,v=0;
  while(u===0)u=Math.random();
  while(v===0)v=Math.random();
  let num=Math.sqrt(-2.0*Math.log(u))*Math.cos(2.0*Math.PI*v);
  num=num/10.0+0.5;
  if(num<0||num>1)return randomNormal(min,max,skew);
  num=Math.pow(num,skew);
  num=num*(max-min)+min;
  return num;
}

setInterval(()=>{
  const errorRate=5;
  const statusCode=Math.random()<errorRate/100?'500':'200';
  requestCounter.labels(statusCode).inc();
  const onlineUsers = resetOnlineUsers ? 0 : 500+Math.round(50*Math.random());
  onlineUsersGauge.set(onlineUsers);
  const observedTime=randomNormal(0,3,4);
  responseTimeHistogram.observe(observedTime);
},150);

app.get('/hello',(req,res)=>{res.send('Hello World!');});
app.get('/metrics', async (req,res)=>{
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));
