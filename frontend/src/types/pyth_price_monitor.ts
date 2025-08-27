/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/pyth_price_monitor.json`.
 */
export type PythPriceMonitor = {
  "address": "7uofSN9N1BD9G4hAeYNtVDztuSAqqAYspp5B3Jp75cVM",
  "metadata": {
    "name": "pythPriceMonitor",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Pyth Price Monitor - On-chain price monitoring using Pyth Network"
  },
  "instructions": [
    {
      "name": "closeMonitor",
      "docs": [
        "Close and remove a price monitor"
      ],
      "discriminator": [
        205,
        109,
        190,
        128,
        7,
        223,
        200,
        70
      ],
      "accounts": [
        {
          "name": "monitor",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "arg",
                "path": "assetSymbol"
              }
            ]
          }
        },
        {
          "name": "owner",
          "writable": true,
          "signer": true,
          "relations": [
            "monitor"
          ]
        }
      ],
      "args": [
        {
          "name": "assetSymbol",
          "type": "string"
        }
      ]
    },
    {
      "name": "getMonitorInfo",
      "docs": [
        "Get monitor info for a specific asset"
      ],
      "discriminator": [
        65,
        14,
        90,
        227,
        65,
        229,
        143,
        24
      ],
      "accounts": [
        {
          "name": "monitor",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "arg",
                "path": "assetSymbol"
              }
            ]
          }
        },
        {
          "name": "owner",
          "signer": true,
          "relations": [
            "monitor"
          ]
        }
      ],
      "args": [
        {
          "name": "assetSymbol",
          "type": "string"
        }
      ]
    },
    {
      "name": "getPriceData",
      "docs": [
        "Get current price data for a specific asset"
      ],
      "discriminator": [
        213,
        116,
        165,
        253,
        134,
        95,
        60,
        44
      ],
      "accounts": [
        {
          "name": "monitor",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "account",
                "path": "monitor.asset_symbol",
                "account": "priceMonitor"
              }
            ]
          }
        },
        {
          "name": "owner",
          "signer": true,
          "relations": [
            "monitor"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "initializeMonitor",
      "docs": [
        "Initialize a new price monitor for a specific asset"
      ],
      "discriminator": [
        154,
        39,
        147,
        107,
        185,
        146,
        157,
        35
      ],
      "accounts": [
        {
          "name": "monitor",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "arg",
                "path": "assetSymbol"
              }
            ]
          }
        },
        {
          "name": "owner",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "assetSymbol",
          "type": "string"
        },
        {
          "name": "alertThresholdHigh",
          "type": {
            "option": "f64"
          }
        },
        {
          "name": "alertThresholdLow",
          "type": {
            "option": "f64"
          }
        }
      ]
    },
    {
      "name": "setAlertThresholds",
      "docs": [
        "Set alert thresholds for the monitor"
      ],
      "discriminator": [
        198,
        118,
        166,
        18,
        25,
        235,
        114,
        239
      ],
      "accounts": [
        {
          "name": "monitor",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "account",
                "path": "monitor.asset_symbol",
                "account": "priceMonitor"
              }
            ]
          }
        },
        {
          "name": "owner",
          "signer": true,
          "relations": [
            "monitor"
          ]
        }
      ],
      "args": [
        {
          "name": "thresholdHigh",
          "type": {
            "option": "f64"
          }
        },
        {
          "name": "thresholdLow",
          "type": {
            "option": "f64"
          }
        }
      ]
    },
    {
      "name": "toggleMonitor",
      "docs": [
        "Toggle monitor active status"
      ],
      "discriminator": [
        132,
        219,
        151,
        220,
        38,
        177,
        1,
        236
      ],
      "accounts": [
        {
          "name": "monitor",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "account",
                "path": "monitor.asset_symbol",
                "account": "priceMonitor"
              }
            ]
          }
        },
        {
          "name": "owner",
          "signer": true,
          "relations": [
            "monitor"
          ]
        }
      ],
      "args": []
    },
    {
      "name": "updatePrice",
      "docs": [
        "Update price monitor with manual price data"
      ],
      "discriminator": [
        61,
        34,
        117,
        155,
        75,
        34,
        123,
        208
      ],
      "accounts": [
        {
          "name": "monitor",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  99,
                  101,
                  95,
                  109,
                  111,
                  110,
                  105,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "account",
                "path": "monitor.asset_symbol",
                "account": "priceMonitor"
              }
            ]
          }
        },
        {
          "name": "owner",
          "signer": true,
          "relations": [
            "monitor"
          ]
        }
      ],
      "args": [
        {
          "name": "newPrice",
          "type": "i64"
        },
        {
          "name": "confidence",
          "type": "u64"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "priceMonitor",
      "discriminator": [
        120,
        218,
        183,
        198,
        214,
        120,
        105,
        44
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "assetMismatch",
      "msg": "Asset symbol mismatch"
    },
    {
      "code": 6001,
      "name": "unauthorized",
      "msg": "Unauthorized operation"
    },
    {
      "code": 6002,
      "name": "invalidPriceData",
      "msg": "Invalid price data"
    }
  ],
  "types": [
    {
      "name": "priceMonitor",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "assetSymbol",
            "type": "string"
          },
          {
            "name": "alertThresholdHigh",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "alertThresholdLow",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "isActive",
            "type": "bool"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "lastUpdated",
            "type": "i64"
          },
          {
            "name": "currentPrice",
            "type": "i64"
          },
          {
            "name": "priceChange24h",
            "type": "i64"
          },
          {
            "name": "totalAlerts",
            "type": "u32"
          }
        ]
      }
    }
  ]
};
