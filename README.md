<img src="./header.svg" width="100%" alt="Mohammadreza Hosseini — Software Architecture and Applied AI">

I build **AI infrastructure at Hooshafarin**. I work on streaming inference, multi-tenant access control, and the systems that keep billing accurate when a client disconnects.

At **Sharif University of Technology**, I studied how to estimate battery charge when a sensor gives faulty readings. I tested neural estimators against **14 simulated sensor fault types** and measured inference latency on an ESP32-S3.

[Portfolio](https://smrh1379.github.io/) · [LinkedIn](https://www.linkedin.com/in/seyed-mohammadreza-hosseini-8800b919a/) · [Email](mailto:smrh1379@gmail.com)

## Inside the code

**[Arvan Reseller OS](https://github.com/smrh1379/Arvan)** · `PHP`<br>
The cloud provider creates a server, but its response never arrives. My [reconciliation logic](https://github.com/smrh1379/Arvan/blob/1b64cd172b8b0f64364668e02cbeb8fe13b2d0fb/arvan-reseller-os/src/Application/Service/ProvisioningService.php#L165-L187) recovers the order only when exactly one server matches. [Usage fingerprints](https://github.com/smrh1379/Arvan/blob/1b64cd172b8b0f64364668e02cbeb8fe13b2d0fb/arvan-reseller-os/src/Application/Metering/ReconcileUsageService.php#L258-L296) protect the wallet when a billing job runs twice.

**[Drone navigation in AirSim](https://github.com/smrh1379/Bachelor_project_D3QN)** · `Python`<br>
I trained a drone to navigate in simulation. In the [Double DQN training loop](https://github.com/smrh1379/Bachelor_project_D3QN/blob/a365fb1d5ec17ed0b86ca27eef89ff7b6291e5d9/third%20try/pycharm/Drone_DQN.py#L245-L268), one network picks the next action and a second estimates its value to reduce overestimation.

**[Compiler](https://github.com/smrh1379/Compiler)** · `Java` `MIPS`<br>
A single array access turns into a sequence of instructions. The [code generator](https://github.com/smrh1379/Compiler/blob/ddd810599915a62564c052d69ec36e931dc55695/phase3/codeGenerator/CodeGen.java#L602-L627) emits both bounds checks before it computes the memory address.
