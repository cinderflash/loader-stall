let port

// Store port for talking to main thread
export function initialize (...args) {
  port = args[0]
  port.start()
}

export async function resolve (specifier, context, next) {
  // Send ping and await pong
  await new Promise(resolve => {
    port.addEventListener('message', event => {
      console.log(event.data)
      resolve()
    }, { once: true })
    port.postMessage('ping')
  })
  
  // Transmit standard resolve
  return next(specifier, context)
}
