export function decimalUnits(value){
 const s=String(value).trim();if(!/^\d{1,7}(\.\d{1,2})?$/.test(s))throw new Error('Use a non-negative number with up to two decimal places (maximum 9,999,999.99).');
 const [whole,fraction='']=s.split('.');return Number(whole)*100+Number(fraction.padEnd(2,'0'));
}
export function calculate({gross,refund,fee,share}){
 const collected=decimalUnits(gross),refunded=decimalUnits(refund),feeBps=decimalUnits(fee),shareBps=decimalUnits(share);
 if(refunded>collected)throw new Error('Refund cannot exceed the collected amount.');
 if(feeBps>10000||shareBps>10000)throw new Error('Percentages must be between 0 and 100.');
 const retained=collected-refunded;
 const feeCents=Math.floor((retained*feeBps+5000)/10000);
 const pool=retained-feeCents;
 const partnerA=Math.floor((pool*shareBps+5000)/10000),partnerB=pool-partnerA;
 return {collected,refunded,retained,feeCents,pool,partnerA,partnerB,difference:collected-refunded-feeCents-partnerA-partnerB};
}
