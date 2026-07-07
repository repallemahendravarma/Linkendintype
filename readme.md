first initalise the backend npm init -y
then install required third-party packages like npm i express dotenv mongoose npm i -g nodemon
then place a mongoose connection string url in .env file
in mongodb when we are not created a db and when we given string like "mongodb://localhost:27017/linkedtype" there is no linkedintype db in mongodb it will automatically creates a linkedintype name db using lazy approach. when we insert anything into db it will show db in disk.
in server.js main file listen the server and import app.js in it 
and create a db folder db.js create mongooose conncetion and export it and import in server.js
