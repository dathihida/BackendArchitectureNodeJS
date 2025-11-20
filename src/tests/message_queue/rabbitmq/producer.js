const amqp = require('amqplib')
const messages = 'hello world rabbitmq'

const runProducer = async () => {
    try {
        const connection = await amqp.connect('amqp://guest:guest@localhost')
        const channel = await connection.createChannel()
        const queue = 'test-topic'
        await channel.assertQueue(queue, { durable: true })

        //send message to consumer channel
        channel.sendToQueue(queue, Buffer.from(messages))
        console.log(" [x] Sent '%s'", messages)
        await channel.close()
    }catch (error) {
        console.error('Error in RabbitMQ producer:', error)
    }
}
runProducer().catch(console.error)