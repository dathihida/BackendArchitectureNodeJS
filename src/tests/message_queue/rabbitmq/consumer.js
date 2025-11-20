const amqp = require('amqplib')

const runConsumer = async () => {
    try {
        const connection = await amqp.connect('amqp://guest:guest@localhost')
        const channel = await connection.createChannel()
        const queue = 'test-topic'
        await channel.assertQueue(queue, { durable: true })

        //send message to consumer channel
        channel.consume(queue, (messages) =>{
            console.log(`Received ${messages.content.toString()}`);
        },{
            noAck: true
        })
    }catch (error) {
        console.error('Error in RabbitMQ producer:', error)
    }
}
runConsumer().catch(console.error)