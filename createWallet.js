const { ethers } = require('ethers');

// 새 랜덤 지갑 생성
const wallet = ethers.Wallet.createRandom();

console.log('--- 새 지갑 생성 완료 ---');
console.log(`Address (주소): ${wallet.address}`);
console.log(`Mnemonic (니모닉): ${wallet.mnemonic.phrase}`);
console.log(`🚨 Private Key (개인키): ${wallet.privateKey}`);
console.log('-------------------------');
console.log('경고: 이 개인키를 절대 타인에게 노출하거나 git에 커밋하지 마세요.');