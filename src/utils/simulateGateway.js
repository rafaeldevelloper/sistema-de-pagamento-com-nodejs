async function simulateGateway(payment) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const outcomes = ['paid', 'failed'];
      const randomStatus = outcomes[Math.floor(Math.random() * outcomes.length)];
      resolve(randomStatus);
    }, 1000);
  });
}

module.exports = simulateGateway;