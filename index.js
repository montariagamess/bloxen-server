const { Server, Room } = require("colyseus");

class BloxenRoom extends Room {
  onCreate() {
    this.maxClients = 16;
  }
}

const port = Number(process.env.PORT || 2567);
const gameServer = new Server();
gameServer.define("bloxen", BloxenRoom);
gameServer.listen(port);
console.log("Bloxen server listening on", port);
