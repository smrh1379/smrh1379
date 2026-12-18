<a href="https://smrh1379.github.io/smrh1379/"><img src="https://raw.githubusercontent.com/smrh1379/smrh1379/08c5c52f88957279b57d924c6230e7fd2f411fbe/header.svg" width="100%" alt="Mohammadreza Hosseini · Systems Lab · Software Architecture and Applied AI"></a>

**I build AI and cloud infrastructure at Hooshafarin.** A timeout leaves a hard question unanswered. If the work finished but the reply never arrived, what can we safely retry?

[Open the lab ↗](https://smrh1379.github.io/smrh1379/)　·　[Portfolio](https://smrh1379.github.io/)　·　[LinkedIn](https://www.linkedin.com/in/seyed-mohammadreza-hosseini-8800b919a/)　·　[Email](mailto:smrh1379@gmail.com)

## Systems lab

Choose a failure, step through the events, and inspect the outcome. [Source](./docs/models.mjs) · [Tests](./tests/models.test.mjs)

<a href="https://smrh1379.github.io/smrh1379/#stream"><img src="./docs/stream.svg" width="100%" alt="Run Hooshafarin Platform lab. The gateway streams tokens to a client and settles usage with a wallet."></a>

**[Can a retry charge a customer twice?](https://smrh1379.github.io/smrh1379/#stream)** I separated response streaming from wallet settlement. Drop the connection after the first tokens, then lose the wallet acknowledgment. Watch two attempts produce one debit.

<a href="https://smrh1379.github.io/smrh1379/#cloud"><img src="./docs/cloud.svg" width="100%" alt="Run Hoosh Cloud lab. Provision a resource and verify its completion callback."></a>

**[When is a workspace ready?](https://smrh1379.github.io/smrh1379/#cloud)** I tied each provisioning request to a stable job key and a signed callback. Try a missing callback or a valid message for the wrong job.

<a href="https://smrh1379.github.io/smrh1379/#vision"><img src="./docs/vision.svg" width="100%" alt="Run Hoosh-Eye lab. A single waiting frame connects inference to a slow preview publisher."></a>

**[Which frames should a slow preview drop?](https://smrh1379.github.io/smrh1379/#vision)** I gave each camera one pending preview slot. Slow down the publisher and see how a fresh frame replaces a stale one while inference keeps running.

## Inside the code

- **[Arvan Reseller OS](https://github.com/smrh1379/Arvan) · PHP** — [Recover a timed-out server order](https://github.com/smrh1379/Arvan/blob/1b64cd172b8b0f64364668e02cbeb8fe13b2d0fb/arvan-reseller-os/src/Application/Service/ProvisioningService.php#L165-L187) and [deduplicate usage records](https://github.com/smrh1379/Arvan/blob/1b64cd172b8b0f64364668e02cbeb8fe13b2d0fb/arvan-reseller-os/src/Application/Metering/ReconcileUsageService.php#L258-L296) before billing.
- **[Drone navigation](https://github.com/smrh1379/Bachelor_project_D3QN) · Python** — Follow the [Double DQN update in AirSim](https://github.com/smrh1379/Bachelor_project_D3QN/blob/a365fb1d5ec17ed0b86ca27eef89ff7b6291e5d9/third%20try/pycharm/Drone_DQN.py#L245-L268). One network picks the action and another estimates its value.
- **[Compiler](https://github.com/smrh1379/Compiler) · Java** — Trace an array access through the [MIPS code generator](https://github.com/smrh1379/Compiler/blob/ddd810599915a62564c052d69ec36e931dc55695/phase3/codeGenerator/CodeGen.java#L602-L627), from bounds checks to address arithmetic.

## Applied AI & research

**Sanadify · Document AI**<br>
I built a review step into document ingestion and tested what happens to cached answers when someone loses access to a source.

**ZarinPulse · Payment analytics**<br>
I reconstructed **2,062,839 checkout sessions** from 2,213,289 source rows so that repeated payment attempts wouldn’t distort conversion rates.

**Sharif University of Technology · Computer architecture**<br>
For my master’s research, I tested neural battery estimators against **14 simulated sensor fault types** and measured end-to-end latency on an ESP32-S3.

---

<sub>Lab models use synthetic events. Run all nine checks locally with <code>node --test tests/models.test.mjs</code> in the <a href="https://github.com/smrh1379/smrh1379">profile repository</a>.</sub>
