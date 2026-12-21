/*
Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
/**
 * The Amazon RabbitMQ Broker Engine version.
 *
 * RabbitMQ 4.x brokers run only on `mq.m7g` instance types.
 *
 * @see https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rabbitmq-version-management.html
 */
export class RabbitMqBrokerEngineVersion {
  public static readonly V4_3 = new RabbitMqBrokerEngineVersion("4.3");
  public static readonly V4_2 = new RabbitMqBrokerEngineVersion("4.2");

  /** @deprecated Amazon MQ ends support for RabbitMQ 3.13 on June 15, 2027. Use V4_2 or later. */
  public static readonly V3_13 = new RabbitMqBrokerEngineVersion("3.13");

  /** @deprecated RabbitMQ 3.12 reached end of support on March 17, 2025. */
  public static readonly V3_12_13 = new RabbitMqBrokerEngineVersion("3.12.13");

  /** @deprecated RabbitMQ 3.11 reached end of support on February 17, 2025. */
  public static readonly V3_11_28 = new RabbitMqBrokerEngineVersion("3.11.28");

  /** @deprecated RabbitMQ 3.11 reached end of support on February 17, 2025. */
  public static readonly V3_11_20 = new RabbitMqBrokerEngineVersion("3.11.20");

  /** @deprecated RabbitMQ 3.11 reached end of support on February 17, 2025. */
  public static readonly V3_11_16 = new RabbitMqBrokerEngineVersion("3.11.16");

  public static of(version: string): RabbitMqBrokerEngineVersion {
    return new RabbitMqBrokerEngineVersion(version);
  }

  // eslint-disable-next-line no-useless-constructor, no-empty-function
  protected constructor(private readonly version: string) {}

  public toString() {
    return this.version;
  }
}
