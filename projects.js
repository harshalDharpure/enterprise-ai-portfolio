const projects = [
  ['BankOS AI','Banking','Simulate a transfer approval and role permissions.','Live prototype'],
  ['CreditMind','Banking','Explore transparent lending decision support.','Live prototype'],
  ['FraudGraph','Banking','Investigate suspicious transactions and relationships.','Live prototype'],
  ['DocuTrust','Banking','Extract fields from predefined fictional text.','Live prototype'],
  ['OmniBank','Banking','Explore predefined banking FAQ and handoff scenarios.','Live prototype'],
  ['CoreBank Nexus','Banking','Explore recovery and reconciliation for simulated transfers.','Live prototype'],
  ['InferOS','Platforms','Simulate model backend selection without running inference.','Live prototype'],
  ['ModelForge','Platforms','Train a tiny linear model on synthetic examples.','Live prototype'],
  ['EvalOps','Platforms','Measure AI quality and identify regressions.','Live prototype'],
  ['SentinelAI','Platforms','Assess AI security risks and policy decisions.','Live prototype'],
  ['SecureShip AI','Platforms','Evaluate fictional artifact metadata against release rules.','Live prototype'],
  ['QualityGrid','Platforms','Apply quality thresholds to fictional release metrics.','Live prototype'],
  ['HealthGuard AI','Industry','Replay synthetic acceleration with an impact threshold.','Live prototype'],
  ['FactoryBrain','Industry','Flag a simulated temperature excursion.','Live prototype'],
  ['EnterpriseMind','Industry','Explore search over fictional workplace documents.','Live prototype']
].map(([name,category,description,status],index)=>({name,category,description,status,repository:['bankos-ai','creditmind','fraudgraph','docutrust','omnibank','corebank-nexus','inferos','modelforge','evalops','sentinel-ai','secureship-ai','qualitygrid','healthguard-ai','factorybrain','enterprisemind'][index],demo:({'BankOS AI':'https://bankos-ai.vercel.app/','CreditMind':'https://creditmind-chi.vercel.app/','FraudGraph':'https://fraudgraph-rho.vercel.app/','DocuTrust':'https://docutrust-kappa.vercel.app/','OmniBank':'https://omnibank-opal.vercel.app/','CoreBank Nexus':'https://corebank-nexus.vercel.app/','InferOS':'https://inferos-alpha.vercel.app/','ModelForge':'https://modelforge-iota.vercel.app/','EvalOps':'https://evalops-seven.vercel.app/','SentinelAI':'https://sentinel-ai-chi-five.vercel.app/','SecureShip AI':'https://secureship-ai.vercel.app/','QualityGrid':'https://qualitygrid.vercel.app/','HealthGuard AI':'https://healthguard-ai-two.vercel.app/','FactoryBrain':'https://factorybrain-ashy.vercel.app/','EnterpriseMind':'https://enterprisemind-rho.vercel.app/'})[name]||null}));
if(typeof module!=='undefined') module.exports=projects;
