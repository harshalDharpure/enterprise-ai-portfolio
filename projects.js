const projects = [
  ['BankFlow AI — Banking Workflow Assistant','Banking','Simulate a transfer approval and role permissions.','Live prototype'],
  ['CreditRisk AI — Lending Risk Explorer','Banking','Explore transparent lending decision support.','Live prototype'],
  ['FraudWatch AI — Transaction Monitoring','Banking','Investigate suspicious transactions and relationships.','Live prototype'],
  ['DocuExtract AI — Document Field Extraction','Banking','Extract fields from predefined fictional text.','Live prototype'],
  ['BankAssist AI — Banking FAQ & Support','Banking','Explore predefined banking FAQ and handoff scenarios.','Live prototype'],
  ['BankConnect AI — Transfer Recovery Simulator','Banking','Explore recovery and reconciliation for simulated transfers.','Live prototype'],
  ['ModelRoute AI — Inference Routing Simulator','Platforms','Simulate model backend selection without running inference.','Live prototype'],
  ['ModelTrain AI — Model Training Playground','Platforms','Train a tiny linear model on synthetic examples.','Live prototype'],
  ['EvalGuard AI — Response Evaluation','Platforms','Measure AI quality and identify regressions.','Live prototype'],
  ['PromptShield AI — AI Security Checks','Platforms','Assess AI security risks and policy decisions.','Live prototype'],
  ['DeployGuard AI — Release Security Checks','Platforms','Evaluate fictional artifact metadata against release rules.','Live prototype'],
  ['QualityGate AI — Release Readiness','Platforms','Apply quality thresholds to fictional release metrics.','Live prototype'],
  ['FallWatch AI — Wearable Impact Research','Industry','Replay synthetic acceleration with an impact threshold.','Live prototype'],
  ['FactoryMonitor AI — Equipment Alert Simulator','Industry','Flag a simulated temperature excursion.','Live prototype'],
  ['WorkplaceSearch AI — Document Search','Industry','Explore search over fictional workplace documents.','Live prototype']
].map(([name,category,description,status],index)=>({name,category,description,status,repository:['bankos-ai','creditmind','fraudgraph','docutrust','omnibank','corebank-nexus','ModelRouteAI','modelforge','evalops','sentinel-ai','secureship-ai','qualitygrid','healthguard-ai','factorybrain','enterprisemind'][index],demo:({'BankFlow AI — Banking Workflow Assistant':'https://bankos-ai.vercel.app/','CreditRisk AI — Lending Risk Explorer':'https://creditmind-chi.vercel.app/','FraudWatch AI — Transaction Monitoring':'https://fraudgraph-rho.vercel.app/','DocuExtract AI — Document Field Extraction':'https://docutrust-kappa.vercel.app/','BankAssist AI — Banking FAQ & Support':'https://omnibank-opal.vercel.app/','BankConnect AI — Transfer Recovery Simulator':'https://corebank-nexus.vercel.app/','ModelRoute AI — Inference Routing Simulator':'https://inferos-alpha.vercel.app/','ModelTrain AI — Model Training Playground':'https://modelforge-iota.vercel.app/','EvalGuard AI — Response Evaluation':'https://evalops-seven.vercel.app/','PromptShield AI — AI Security Checks':'https://sentinel-ai-chi-five.vercel.app/','DeployGuard AI — Release Security Checks':'https://secureship-ai.vercel.app/','QualityGate AI — Release Readiness':'https://qualitygrid.vercel.app/','FallWatch AI — Wearable Impact Research':'https://healthguard-ai-two.vercel.app/','FactoryMonitor AI — Equipment Alert Simulator':'https://factorybrain-ashy.vercel.app/','WorkplaceSearch AI — Document Search':'https://enterprisemind-rho.vercel.app/'})[name]||null}));
if(typeof module!=='undefined') module.exports=projects;
