/*
Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { SecretValue, Stack } from "aws-cdk-lib";
import { Match, Template } from "aws-cdk-lib/assertions";
import { InstanceClass, InstanceSize, InstanceType } from "aws-cdk-lib/aws-ec2";
import { Secret } from "aws-cdk-lib/aws-secretsmanager";
import { PhysicalResourceId } from "aws-cdk-lib/custom-resources";
import {
  HttpMethods,
  RabbitMqBrokerEngineVersion,
  RabbitMqBrokerInstance,
  RabbitMqCustomResource,
} from "../../../src";

describe("RabbitMqCustomResource runtime", () => {
  test("the custom resource function runs on Node.js 22", () => {
    const stack = new Stack();

    const broker = new RabbitMqBrokerInstance(stack, "Broker", {
      publiclyAccessible: true,
      version: RabbitMqBrokerEngineVersion.V4_3,
      instanceType: InstanceType.of(InstanceClass.M7G, InstanceSize.MEDIUM),
      admin: {
        username: "admin",
        password: SecretValue.unsafePlainText("password-for-tests"),
      },
    });

    new RabbitMqCustomResource(stack, "ListQueues", {
      broker,
      credentials: new Secret(stack, "Credentials"),
      onCreate: {
        path: "/api/queues",
        method: HttpMethods.GET,
        physicalResourceId: PhysicalResourceId.of("list-queues"),
      },
    });

    const template = Template.fromStack(stack);

    template.hasResourceProperties("AWS::Lambda::Function", {
      Description: Match.stringLikeRegexp("rabbitmq/custom-resource/handler"),
      Runtime: "nodejs22.x",
    });

    const runtimes = Object.values(
      template.findResources("AWS::Lambda::Function"),
    ).map((fn) => fn.Properties.Runtime);
    expect(runtimes).not.toContain("nodejs18.x");
  });
});
