//importando as dependências
const bip32 = require("bip32");
const bip39 = require("bip39");
const bitcoin = require("bitcoinjs-lib");

// Definir a rede. A rede pode ser 'bitcoin.networks.bitcoin' para mainnet ou 'bitcoin.networks.testnet' para testnet
const network = bitcoin.networks.testnet;

// Caminho de derivação para a primeira carteira HD
const path = "m/49'/1'/0'/0";

// Gerar mnemonico e semente
let mnemonic = bip39.generateMnemonic();
const seed = bip39.mnemonicToSeedSync(mnemonic);

// Criar a raiz da carteira HD
let root = bip32.fromSeed(seed, network);

// Criando uma conta
let account = root.derivePath(path);

// Derivando a primeira carteira (index 0)
let node = account.derive(0).derive(0);

// Gerar o endereço da carteira
let btcAddress = bitcoin.payments.p2pkh({
  pubkey: node.publicKey,
  network: network,
}).address;

console.log("carteira HD gerada:");
console.log("endereço BTC:", btcAddress);
console.log("Chave privada:", node.toWIF());
console.log("Seed:", mnemonic);
