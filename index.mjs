import module from 'node:module'

// Create channel
const channel = new MessageChannel()

// Respond to pings
channel.port1.addEventListener('message', event => {
  console.log(event.data)
  channel.port1.postMessage('PONG')
})
channel.port1.start()

// Register loader
module.register('./loader.mjs', import.meta.url, {
  data: channel.port2,
  transferList: [channel.port2]
})

// Sleep for given time
async function sleep (milliseconds) {
  return new Promise(resolve => { setTimeout(resolve, milliseconds) })
}

// Import to run resolve hook
for (;;) {
  await import('./stub.mjs')
  await sleep(1_000)
}
