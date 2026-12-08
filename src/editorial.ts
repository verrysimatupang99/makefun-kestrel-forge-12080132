const hedgingLanguage = /\b(?:might|could|may|probably|perhaps|possibly|if)\b/iu;
const cryptoSignal = /\b(?:crypto|chain|USDC|BTC|Bitcoin|ETH|DeFi|stablecoin|wallet|x402|token)\b/iu;
const aiSignal = /\b(?:AI|agent|model|machine)\b/iu;
const timeSignal = /\b(?:2027|Q[1-4] 2027|January 2027|February 2027|March 2027|April 2027|May 2027|June 2027|July 2027|August 2027|September 2027|October 2027|November 2027|December 2027)\b/iu;
const checkableSignal = /(?:\d|\$|%|first|every|largest|half|majority)/iu;

export function assertEditorialShape(text: string): void {
  if (!aiSignal.test(text)) throw new Error('prediction must explicitly involve AI');
  if (!cryptoSignal.test(text)) throw new Error('prediction must explicitly involve crypto');
  if (!timeSignal.test(text)) throw new Error('prediction must be anchored in 2027');
  if (!checkableSignal.test(text)) throw new Error('prediction needs a measurable or named milestone');
  if (hedgingLanguage.test(text)) throw new Error('prediction must commit, not hedge');
}
