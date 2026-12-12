const projects = [
  ['BankOS AI','Banking','Coordinate simulated banking workflows with controlled permissions.','Live prototype'],
  ['CreditMind','Banking','Explore transparent lending decision support.','Live prototype'],
  ['FraudGraph','Banking','Investigate suspicious transactions and relationships.','Live prototype'],
  ['DocuTrust','Banking','Extract and review information from banking documents.','Live prototype'],
  ['OmniBank','Banking','Support multilingual banking conversations.','Live prototype'],
  ['CoreBank Nexus','Banking','Explore recovery and reconciliation for simulated transfers.','Live prototype'],
  ['InferOS','Platforms','Serve and measure AI models on available infrastructure.','Live prototype'],
  ['ModelForge','Platforms','Track datasets, training, evaluations, and releases.','Live prototype'],
  ['EvalOps','Platforms','Measure AI quality and identify regressions.','Live prototype'],
  ['SentinelAI','Platforms','Assess AI security risks and policy decisions.','Live prototype'],
  ['SecureShip AI','Platforms','Support secure, repeatable application delivery.','Live prototype'],
  ['QualityGrid','Platforms','Bring functional, security, and AI quality checks together.','Live prototype'],
  ['HealthGuard AI','Industry','Research wearable sensor analysis and fall detection.','Live prototype'],
  ['FactoryBrain','Industry','Explore equipment telemetry and predictive maintenance.','Live prototype'],
  ['EnterpriseMind','Industry','Explore search over fictional workplace documents.','Live prototype']
].map(([name,category,description,status],index)=>({name,category,description,status,repository:['bankos-ai','creditmind','fraudgraph','docutrust','omnibank','corebank-nexus','inferos','modelforge','evalops','sentinel-ai','secureship-ai','qualitygrid','healthguard-ai','factorybrain','enterprisemind'][index],demo:({'BankOS AI':'https://bankos-ai.vercel.app/','CreditMind':'https://creditmind-chi.vercel.app/','FraudGraph':'https://fraudgraph-rho.vercel.app/','DocuTrust':'https://docutrust-kappa.vercel.app/','OmniBank':'https://omnibank-opal.vercel.app/','CoreBank Nexus':'https://corebank-nexus.vercel.app/','InferOS':'https://inferos-alpha.vercel.app/','ModelForge':'https://modelforge-iota.vercel.app/','EvalOps':'https://evalops-seven.vercel.app/','SentinelAI':'https://sentinel-ai-chi-five.vercel.app/','SecureShip AI':'https://secureship-ai.vercel.app/','QualityGrid':'https://qualitygrid.vercel.app/','HealthGuard AI':'https://healthguard-ai-two.vercel.app/','FactoryBrain':'https://factorybrain-ashy.vercel.app/','EnterpriseMind':'https://enterprisemind-rho.vercel.app/'})[name]||null}));
if(typeof module!=='undefined') module.exports=projects;
