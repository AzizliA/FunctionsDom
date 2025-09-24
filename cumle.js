function simvolSay(cumle, simvol) {
  let say = cumle.split("").filter(ch => ch === simvol).length;
  console.log(`"${simvol}" simvolundan cümlədə ${say} ədəd var.`);
}

simvolSay("Salam, necesen?", "a");