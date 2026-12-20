export const electronicsPilotLesson = {
  id: 'EL-M01-C01-L01',
  domain: 'Electronics',
  module: 'Module 01 · Electrical foundations',
  chapter: 'Chapter 01 · Electrical quantities',
  title: 'Introduction to Electrical Quantities',
  level: 'Beginner',
  duration: '35–45 min',
  summary: 'Understand charge, voltage, current, resistance, electrical power and the basic measurements used in circuit analysis.',
  objectives: [
    'Define electric charge, current, voltage and resistance.',
    'Use the relationships between voltage, current and resistance.',
    'Calculate electrical power in a simple DC circuit.',
    'Identify basic measuring instruments and safe low-voltage practices.'
  ],
  sections: [
    { heading: '1. What is electricity?', paragraphs: [
      'Electricity is associated with the presence and movement of electric charge. In a metal conductor, some electrons can move through the material. When a suitable closed circuit and a potential difference are provided, charge flows through the circuit.',
      'A circuit needs a source, conducting connections and a load. A switch can open or close the path. If the path is open, steady current cannot flow.'
    ]},
    { heading: '2. Four essential electrical quantities', paragraphs: [
      'Electric charge (Q) is a property of matter. Its SI unit is the coulomb (C).',
      'Current (I) describes the rate of flow of electric charge. One ampere is one coulomb per second: I = Q / t.',
      'Voltage (V) is electric potential difference between two points. It is measured in volts (V) and represents energy transferred per unit charge.',
      'Resistance (R) describes how strongly a component opposes current. Its SI unit is the ohm (Ω).'
    ]},
    { heading: '3. Ohm’s law', paragraphs: [
      'For an ohmic component under constant physical conditions, voltage, current and resistance are related by V = I × R. Rearranging gives I = V / R and R = V / I.',
      'Worked example: a 6 Ω resistor is connected across a 12 V DC supply. The current is I = 12 / 6 = 2 A.',
      'Worked example: a 1 kΩ resistor carries 5 mA. The voltage across it is V = 0.005 × 1000 = 5 V.'
    ]},
    { heading: '4. Electrical power and energy', paragraphs: [
      'Power is the rate at which electrical energy is transferred. For a DC circuit, P = V × I. Using Ohm’s law, it can also be written as P = I²R or P = V²/R.',
      'A 12 V load drawing 0.5 A uses P = 12 × 0.5 = 6 W. Energy transferred over time is E = P × t; the SI unit is the joule (J).'
    ]},
    { heading: '5. Measuring a circuit', paragraphs: [
      'A voltmeter is connected in parallel across the component or points being measured. An ammeter is placed in series so the circuit current passes through it. A multimeter can perform several measurement functions when its mode, terminals and range are selected correctly.',
      'Before measuring, check the instrument rating, lead sockets, selected function and expected range. Never place a meter configured for current measurement directly across a voltage source.'
    ]}
  ],
  example: { title: 'Worked example · Find the resistor current', steps: [
    'Given: supply voltage V = 9 V and resistance R = 3 kΩ.',
    'Convert resistance: 3 kΩ = 3000 Ω.',
    'Apply Ohm’s law: I = V / R = 9 / 3000 A.',
    'Answer: I = 0.003 A = 3 mA.'
  ]},
  practical: { title: 'Low-voltage LED investigation', materials: 'A regulated, isolated 5 V DC supply, one suitable LED, a resistor, a breadboard and a multimeter.', steps: [
    'Disconnect power before assembling the circuit.',
    'Choose a resistor using R = (Vsupply − VLED) / ILED, using the LED datasheet values and a conservative target current.',
    'Check LED polarity and resistor power rating. Have the circuit reviewed by a knowledgeable supervisor if you are new to electronics.',
    'Connect the resistor in series with the LED, then apply the low-voltage supply.',
    'Measure the voltage across the resistor and LED with the correct meter settings; compare observations with your calculations.'
  ], safety: 'Use only a regulated, isolated low-voltage DC supply. Do not connect this activity to mains electricity. Observe LED polarity and component ratings; disconnect power before changing wiring.'},
  questions: [
    { q: 'What is the SI unit of electric current?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], answer: 1, explanation: 'Current is measured in amperes (A), equivalent to coulombs per second.' },
    { q: 'A 10 Ω resistor is connected to 20 V. What current flows?', options: ['0.5 A', '2 A', '10 A', '200 A'], answer: 1, explanation: 'Ohm’s law gives I = V/R = 20/10 = 2 A.' },
    { q: 'How should a voltmeter be connected?', options: ['In series', 'In parallel', 'Across the supply current terminal only', 'It is not connected to a circuit'], answer: 1, explanation: 'A voltmeter measures potential difference between two points, so it is connected in parallel.' },
    { q: 'A device uses 12 V at 0.25 A. What is its power?', options: ['3 W', '12.25 W', '48 W', '0.02 W'], answer: 0, explanation: 'P = V × I = 12 × 0.25 = 3 W.' },
    { q: 'What should you do before changing circuit wiring?', options: ['Increase the supply voltage', 'Disconnect power', 'Short the supply terminals', 'Switch the meter to current and bridge the supply'], answer: 1, explanation: 'Disconnect power before changing wiring to reduce the risk of shorts and component damage.' }
  ]
} as const;
