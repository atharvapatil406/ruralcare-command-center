# 🚑 LifeLink Operations — RuralCare Command Center

> **Emergency medical dispatch & A* route optimization for rural healthcare.**

🌐 **[🚀 LIVE DEMO — Open LifeLink Command Center](https://ruralcare-command-center.web.app/)**

---

## 🎯 What is LifeLink?

LifeLink is a simulated emergency medical command center designed to help a dispatcher quickly answer:

> **Which ambulance should respond, which hospital should receive the patient, and what route should the ambulance take?**

The system combines emergency prioritization, ambulance assignment, hospital evaluation, and **A\* pathfinding** into one operational workflow.

### 🚨 Emergency → 🚑 Ambulance → 🏥 Hospital → 🗺️ Route

---

## 💡 The Problem

In rural emergency situations, the closest hospital is not always the best hospital.

A suitable destination may depend on:

- 👨‍⚕️ Required specialist availability
- 🛏️ Emergency bed availability
- 💊 Required medicine availability
- 🚑 Ambulance availability
- 🗺️ Road accessibility
- ⏱️ Travel time

LifeLink brings these factors together to support a faster and more informed dispatch decision.

---

## 🧠 How the System Works

### 1. 🚨 Emergency Received

An emergency request enters the command center with information such as:

- Emergency location
- Severity
- Required medical specialty

### 2. 🚑 Ambulance Assigned

The system evaluates available ambulances and assigns a suitable responding unit.

### 3. 🏥 Hospital Selected

Candidate hospitals are evaluated based on operational requirements such as:

- Specialist availability
- Emergency bed availability
- Required medicine availability

Hospitals that cannot satisfy the emergency requirements can be rejected with a reason.

### 4. 🗺️ A* Route Calculation

The routing engine calculates an available path through the rural road network using **A\***.

The map displays the actual calculated path rather than a decorative or hardcoded route.

### 5. 🚧 Road Closure

A road can be closed during the simulation.

If the closed road affects the current route, the system recalculates the path.

```text
NORMAL

🚑 Ambulance ─────→ 🚨 Patient ─────→ 🏥 Hospital
                        

ROAD CLOSED

🚑 Ambulance ─────→ 🚨 Patient
                         X
                    🚧 ROAD CLOSED


RECALCULATED

🚑 Ambulance ──→ Junction ──→ Alternate Road ──→ 🏥 Hospital
