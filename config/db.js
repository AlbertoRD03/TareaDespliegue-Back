import mongoose from 'mongoose';

const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error('MONGO_URI no definido');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB conectado');
  } catch (err) {
    console.error('Error al conectar con MongoDB:', err.message);
    throw err;
  }
};

export default connectDB;
